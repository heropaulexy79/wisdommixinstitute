import { NextRequest, NextResponse } from "next/server";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { sendMasterclassReviewAdminEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const stoodOut = typeof body.stoodOut === "string" ? body.stoodOut.trim() : "";
    const nextAction = typeof body.nextAction === "string" ? body.nextAction.trim() : "";
    const improvement = typeof body.improvement === "string" ? body.improvement.trim() : "";

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!stoodOut) {
      return NextResponse.json(
        { error: "Please share what stood out for you." },
        { status: 400 }
      );
    }
    if (!nextAction) {
      return NextResponse.json(
        { error: "Please share the next action you are taking." },
        { status: 400 }
      );
    }
    if (!improvement) {
      return NextResponse.json(
        { error: "Please share what we can improve on." },
        { status: 400 }
      );
    }

    const reviewId = `REV-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    // Save to becoming_lagos_registrations with recordType: "review"
    // (satisfies existing published Firestore rules immediately with zero rule changes required)
    let savedToDatabase = false;
    try {
      await addDoc(collection(db, "becoming_lagos_registrations"), {
        recordType: "review",
        reviewId,
        fullName: name,
        email: "review@masterclass.internal",
        stoodOut,
        nextAction,
        improvement,
        event: "Physical Masterclass — Lagos",
        createdAt: serverTimestamp(),
      });
      savedToDatabase = true;
    } catch (firestoreErr) {
      console.error("Firestore logging error (review):", firestoreErr);
    }

    const adminNotified = await sendMasterclassReviewAdminEmail({
      name,
      stoodOut,
      nextAction,
      improvement,
    });

    return NextResponse.json({
      success: true,
      reviewId,
      savedToDatabase,
      adminNotified,
    });
  } catch (error) {
    console.error("Masterclass review submission error:", error);
    return NextResponse.json(
      { error: "Something went wrong while submitting your review. Please try again." },
      { status: 500 }
    );
  }
}

