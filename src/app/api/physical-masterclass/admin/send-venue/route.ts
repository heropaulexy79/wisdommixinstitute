import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  sendBecomingLagosVenueEmail,
  sendMasterclassThankYouEmail,
  MasterclassEmailType,
} from "@/lib/email";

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

export async function POST(req: NextRequest) {
  const auth = isAuthorized(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const venueName = typeof body.venueName === "string" ? body.venueName.trim() : "";
    const venueAddress = typeof body.venueAddress === "string" ? body.venueAddress.trim() : "";
    const mapsLink = typeof body.mapsLink === "string" ? body.mapsLink.trim() : "";
    const extraNote = typeof body.extraNote === "string" ? body.extraNote.trim() : "";
    const validTypes: MasterclassEmailType[] = [
      "venue",
      "reminder",
      "tonight",
      "morning",
      "thankyou",
    ];
    const emailType: MasterclassEmailType = validTypes.includes(body.emailType)
      ? body.emailType
      : "thankyou";
    const isThankYou = emailType === "thankyou";
    const appUrl =
      req.nextUrl?.origin ||
      process.env.NEXT_PUBLIC_APP_URL ||
      "https://nexleadershipcommunity.com";
    const reviewUrl =
      typeof body.reviewUrl === "string" && /^https?:\/\//i.test(body.reviewUrl.trim())
        ? body.reviewUrl.trim()
        : `${appUrl}/physical-masterclass/review`;
    const testOnly = Boolean(body.testOnly);
    const testEmail =
      typeof body.testEmail === "string" && body.testEmail.trim()
        ? body.testEmail.trim()
        : "wisdomseriesofficial@gmail.com";

    if (!isThankYou && (!venueName || !venueAddress)) {
      return NextResponse.json(
        { error: "Please provide both the venue name and full address." },
        { status: 400 }
      );
    }

    if (testOnly) {
      const ok = isThankYou
        ? await sendMasterclassThankYouEmail({
            to: testEmail,
            fullName: "Joseph (Test Preview)",
            reviewUrl,
            extraNote: extraNote || undefined,
          })
        : await sendBecomingLagosVenueEmail({
            to: testEmail,
            fullName: "Joseph (Test Preview)",
            venueName,
            venueAddress,
            mapsLink: mapsLink || undefined,
            extraNote: extraNote || undefined,
            emailType,
          });

      return NextResponse.json({
        success: ok,
        testOnly: true,
        sent: ok ? 1 : 0,
        failed: ok ? 0 : 1,
        total: 1,
        recipient: testEmail,
        error: ok ? undefined : "Failed to send test email. Check SMTP settings.",
      });
    }

    // Gather unique participants by email
    const recipientsMap = new Map<string, { email: string; fullName: string }>();

    for (const colName of ["becoming_lagos_registrations", "becoming_abj_registrations"]) {
      try {
        const snap = await getDocs(collection(db, colName));
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.recordType === "review") return;
          const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
          const fullName = typeof data.fullName === "string" ? data.fullName.trim() : "Participant";
          if (email && email !== "review@masterclass.internal" && !recipientsMap.has(email)) {
            recipientsMap.set(email, { email, fullName });
          }
        });
      } catch (err) {
        console.error(`Error reading ${colName}:`, err);
      }
    }

    const recipients = Array.from(recipientsMap.values());
    if (recipients.length === 0) {
      return NextResponse.json(
        { error: "No registered participants found yet." },
        { status: 400 }
      );
    }

    let sent = 0;
    let failed = 0;
    const batchSize = 5;

    for (let i = 0; i < recipients.length; i += batchSize) {
      const batch = recipients.slice(i, i + batchSize);
      const results = await Promise.all(
        batch.map((r) =>
          isThankYou
            ? sendMasterclassThankYouEmail({
                to: r.email,
                fullName: r.fullName,
                reviewUrl,
                extraNote: extraNote || undefined,
              })
            : sendBecomingLagosVenueEmail({
                to: r.email,
                fullName: r.fullName,
                venueName,
                venueAddress,
                mapsLink: mapsLink || undefined,
                extraNote: extraNote || undefined,
                emailType,
              })
        )
      );
      results.forEach((ok) => {
        if (ok) sent++;
        else failed++;
      });
    }

    return NextResponse.json({
      success: true,
      testOnly: false,
      total: recipients.length,
      sent,
      failed,
    });
  } catch (error) {
    console.error("Bulk send venue error:", error);
    return NextResponse.json(
      { error: "Failed to send venue emails." },
      { status: 500 }
    );
  }
}

