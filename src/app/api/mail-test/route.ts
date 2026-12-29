import { NextResponse } from "next/server";
import { verifyMailer } from "@/lib/mailer";

export const runtime = "nodejs";

export async function GET() {
  try {
    await verifyMailer();

    return NextResponse.json({
      success: true,
      message: "SMTP connection verified successfully.",
    });
  } catch (error) {
    console.error("SMTP verification failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "SMTP connection failed. Check your credentials.",
      },
      { status: 500 }
    );
  }
}