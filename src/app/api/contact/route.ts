
import { NextResponse } from "next/server";

import { transporter } from "@/lib/mailer";

import {
  adminEnquiryEmail,
  customerConfirmationEmail,
  mentoroidLogoAttachment,
  type ContactData,
} from "@/lib/contact-email";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  website?: unknown;
  projectArea?: unknown;
  projectStage?: unknown;
  projectDetails?: unknown;

  // Hidden honeypot field for basic bot detection.
  website_url?: unknown;
};

const MAX_LENGTH = {
  name: 120,
  email: 254,
  company: 160,
  website: 300,
  projectArea: 120,
  projectStage: 120,
  projectDetails: 5000,
};

const getString = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isWithinLimits = (contact: ContactData): boolean =>
  contact.name.length <= MAX_LENGTH.name &&
  contact.email.length <= MAX_LENGTH.email &&
  (contact.company?.length ?? 0) <= MAX_LENGTH.company &&
  (contact.website?.length ?? 0) <= MAX_LENGTH.website &&
  contact.projectArea.length <= MAX_LENGTH.projectArea &&
  contact.projectStage.length <= MAX_LENGTH.projectStage &&
  contact.projectDetails.length <= MAX_LENGTH.projectDetails;

export async function POST(request: Request) {
  try {
    let payload: ContactPayload;

    try {
      payload = (await request.json()) as ContactPayload;
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request. Please try again.",
        },
        { status: 400 }
      );
    }

    // Silently accept bot submissions without sending emails.
    if (getString(payload.website_url)) {
      return NextResponse.json({
        success: true,
        message: "Your enquiry has been submitted successfully.",
      });
    }

    const contact: ContactData = {
      name: getString(payload.name),
      email: getString(payload.email),
      company: getString(payload.company),
      website: getString(payload.website),
      projectArea: getString(payload.projectArea),
      projectStage: getString(payload.projectStage),
      projectDetails: getString(payload.projectDetails),
    };

    // Required field validation.
    if (
      !contact.name ||
      !contact.email ||
      !contact.projectArea ||
      !contact.projectStage ||
      !contact.projectDetails
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Email validation.
    if (!isValidEmail(contact.email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Field length validation.
    if (!isWithinLimits(contact)) {
      return NextResponse.json(
        {
          success: false,
          message: "Some fields exceed the allowed character limit.",
        },
        { status: 400 }
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL;

    if (!adminEmail) {
      throw new Error("ADMIN_EMAIL is not configured.");
    }

    // 1. Send the enquiry notification to Mentoroid.
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: adminEmail,
      replyTo: {
        name: contact.name,
        address: contact.email,
      },
      subject: `New Project Enquiry | ${contact.name} | Mentoroid`,
      html: adminEnquiryEmail(contact),
      text: `
NEW WEBSITE ENQUIRY - MENTOROID

CONTACT INFORMATION

Name: ${contact.name}
Email: ${contact.email}
Company: ${contact.company || "Not provided"}
Website: ${contact.website || "Not provided"}

PROJECT OVERVIEW

Area of interest: ${contact.projectArea}
Project stage: ${contact.projectStage}

PROJECT DETAILS

${contact.projectDetails}

Reply directly to this email to contact the enquiry sender.
      `.trim(),
      attachments: [
        {
          ...mentoroidLogoAttachment,
        },
      ],
    });

    // 2. Send a confirmation email to the customer.
    // Admin notification is already delivered, so a customer-email
    // failure should not make the entire enquiry submission fail.
    try {
      await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: contact.email,
        replyTo: {
          name: "Mentoroid",
          address: adminEmail,
        },
        subject: "We've received your enquiry | Mentoroid",
        html: customerConfirmationEmail(contact),
        text: `
Hello ${contact.name},

Thank you for contacting Mentoroid.

We've successfully received your enquiry. Our team will review
your requirements and get in touch if further discussion is needed.

YOUR ENQUIRY SUMMARY

Area of interest: ${contact.projectArea}
Project stage: ${contact.projectStage}

We appreciate the opportunity to learn about your goals.

Best regards,
Team Mentoroid
AI, ML & Software Services
        `.trim(),
        attachments: [
          {
            ...mentoroidLogoAttachment,
          },
        ],
      });
    } catch (customerEmailError) {
      console.error(
        "Customer confirmation email failed:",
        customerEmailError
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Contact form submission failed:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "We couldn't submit your enquiry right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
