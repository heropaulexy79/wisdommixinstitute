import { NextRequest, NextResponse } from "next/server";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  sendBecomingAbjConfirmationEmail,
  sendBecomingAbjAdminNotificationEmail,
} from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const expectations = typeof body.expectations === "string" ? body.expectations.trim() : "";

    if (!fullName) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json({ error: "Please enter a valid phone / WhatsApp number." }, { status: 400 });
    }

    const registrationId = `LOS-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    // Log registration to Firestore
    let savedToDatabase = false;
    try {
      await addDoc(collection(db, "becoming_lagos_registrations"), {
        registrationId,
        fullName,
        email,
        phone,
        expectations,
        event: "Physical Masterclass — Lagos",
        eventDate: "2026-12-05",
        eventTime: "8:00 AM WAT",
        city: "Lagos",
        status: "confirmed",
        createdAt: serverTimestamp(),
      });
      savedToDatabase = true;
    } catch (firestoreErr) {
      console.error("Firestore logging error (becoming_lagos_registrations):", firestoreErr);
    }

    const details = {
      fullName,
      email,
      phone,
      expectations: expectations || undefined,
      registrationId,
    };

    const [confirmationSent, adminNotified] = await Promise.all([
      sendBecomingAbjConfirmationEmail(details),
      sendBecomingAbjAdminNotificationEmail(details),
    ]);

    return NextResponse.json({
      success: true,
      registrationId,
      savedToDatabase,
      confirmationSent,
      adminNotified,
    });
  } catch (error) {
    console.error("Becoming Lagos registration error:", error);
    return NextResponse.json(
      { error: "Something went wrong while processing your registration. Please try again." },
      { status: 500 }
    );
  }
}

