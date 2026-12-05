import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface RegistrationRecord {
  id: string;
  registrationId: string;
  fullName: string;
  email: string;
  phone: string;
  expectations: string;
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
  if (typeof val === "object" && val !== null && "toDate" in val && typeof (val as { toDate: () => Date }).toDate === "function") {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === "string") return val;
  return "";
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? "");
  // Prevent CSV formula injection in Excel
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
    const recordsMap = new Map<string, RegistrationRecord>();
    let permissionDenied = false;

    try {
      const snap = await getDocs(collection(db, "becoming_lagos_registrations"));
      snap.forEach((docSnap) => {
        const data = docSnap.data();
        if (data.recordType === "review") return;
        const regId = (data.registrationId as string) || docSnap.id;
        if (!recordsMap.has(regId)) {
          recordsMap.set(regId, {
            id: docSnap.id,
            registrationId: regId,
            fullName: (data.fullName as string) || "",
            email: (data.email as string) || "",
            phone: (data.phone as string) || "",
            expectations: (data.expectations as string) || "",
            createdAt: toIsoDate(data.createdAt),
          });
        }
      });
    } catch (err: unknown) {
      console.error("Error reading becoming_lagos_registrations:", err);
      const code = (err as { code?: string })?.code || "";
      if (code === "permission-denied") {
        permissionDenied = true;
      } else {
        throw err;
      }
    }

    if (permissionDenied) {
      return NextResponse.json(
        {
          error:
            "Firestore denied access to 'becoming_lagos_registrations'. Please publish the updated firebase/firestore.rules in Firebase Console.",
        },
        { status: 403 }
      );
    }

    const registrations = Array.from(recordsMap.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );

    const format = req.nextUrl.searchParams.get("format");
    if (format === "csv") {
      const headers = [
        "Registration ID",
        "Full Name",
        "Email",
        "Phone / WhatsApp",
        "Expectations / Notes",
        "Registered At",
      ];
      const rows = registrations.map((r) => [
        escapeCsvCell(r.registrationId),
        escapeCsvCell(r.fullName),
        escapeCsvCell(r.email),
        escapeCsvCell(r.phone),
        escapeCsvCell(r.expectations),
        escapeCsvCell(r.createdAt ? new Date(r.createdAt).toLocaleString("en-GB") : ""),
      ]);
      const csvContent =
        "\uFEFF" + [headers.join(","), ...rows.map((row) => row.join(","))].join("\r\n");

      return new NextResponse(csvContent, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="physical-masterclass-registrations-${new Date()
            .toISOString()
            .slice(0, 10)}.csv"`,
        },
      });
    }

    return NextResponse.json({
      success: true,
      count: registrations.length,
      registrations,
    });
  } catch (error) {
    console.error("Admin fetch registrations error:", error);
    return NextResponse.json(
      { error: "Failed to load registrations." },
      { status: 500 }
    );
  }
}

