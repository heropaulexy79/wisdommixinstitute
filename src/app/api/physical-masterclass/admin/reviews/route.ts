import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface ReviewRecord {
  id: string;
  reviewId: string;
  name: string;
  stoodOut: string;
  nextAction: string;
  improvement: string;
  createdAt: string;
}

function isAuthorized(req: NextRequest): { ok: boolean; status?: number; error?: string } {
  const expected = process.env.ADMIN_SECRET;
  if (!expected) {
    return {
      ok: false,
      status: 500,
      error: "ADMIN_SECRET is not configured in environment variables.",
    };
  }
  const provided = req.headers.get("x-admin-secret") || "";
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: "Invalid admin passcode." };
  }
  return { ok: true };
}

function toIsoDate(val: unknown): string {
  if (!val) return "";
  if (
    typeof val === "object" &&
    val !== null &&
    "toDate" in val &&
    typeof (val as { toDate: () => Date }).toDate === "function"
  ) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === "string") return val;
  return "";
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? "");
  const safe = /^[=+\-@]/.test(str) ? `'${str}` : str;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export async function GET(req: NextRequest) {
  const auth = isAuthorized(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const reviews: ReviewRecord[] = [];
    const snap = await getDocs(collection(db, "becoming_lagos_registrations"));
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (data.recordType === "review") {
        reviews.push({
          id: docSnap.id,
          reviewId: (data.reviewId as string) || docSnap.id,
          name: (data.fullName as string) || "",
          stoodOut: (data.stoodOut as string) || "",
          nextAction: (data.nextAction as string) || "",
          improvement: (data.improvement as string) || "",
          createdAt: toIsoDate(data.createdAt),
        });
      }
    });

    reviews.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    const format = req.nextUrl.searchParams.get("format");
    if (format === "csv") {
      const headers = [
        "Review ID",
        "Name",
        "What Stood Out",
        "Next Action Taking",
        "What Should We Improve On",
        "Submitted At",
      ];
      const rows = reviews.map((r) => [
        escapeCsvCell(r.reviewId),
        escapeCsvCell(r.name),
        escapeCsvCell(r.stoodOut),
        escapeCsvCell(r.nextAction),
        escapeCsvCell(r.improvement),
        escapeCsvCell(r.createdAt ? new Date(r.createdAt).toLocaleString("en-GB") : ""),
      ]);
      const csvContent =
        "\uFEFF" + [headers.join(","), ...rows.map((row) => row.join(","))].join("\r\n");

      return new NextResponse(csvContent, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="physical-masterclass-reviews-${new Date()
            .toISOString()
            .slice(0, 10)}.csv"`,
        },
      });
    }

    return NextResponse.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Admin fetch reviews error:", error);
    return NextResponse.json({ error: "Failed to load reviews." }, { status: 500 });
  }
}

