import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { contactSubmissionSchema } from "@/lib/validations";

interface ContactApiConfig {
  appPassword: string;
}

function getContactApiConfig(): ContactApiConfig | null {
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");

  if (!appPassword) {
    return null;
  }

  return { appPassword };
}

function jsonError(error: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error }, { status, headers });
}

export async function POST(request: NextRequest) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return jsonError("Send the contact form as JSON.", 415);
  }

  const contentLengthHeader = request.headers.get("content-length");
  const contentLength =
    contentLengthHeader === null ? 0 : Number(contentLengthHeader);
  if (!Number.isFinite(contentLength) || contentLength > 12_000) {
    return jsonError("The submitted message is too large.", 413);
  }

  let payload: unknown;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 12_000) {
      return jsonError("The submitted message is too large.", 413);
    }
    payload = JSON.parse(rawBody);
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      console.error("Could not read contact request body.", error);
    }
    return jsonError("The submitted contact information is invalid.", 400);
  }

  const submission = contactSubmissionSchema.safeParse(payload);
  if (!submission.success) {
    return jsonError("Please check the contact form fields and try again.", 400);
  }

  if (submission.data.website?.trim()) {
    return jsonError("The submitted contact information is invalid.", 400);
  }

  const config = getContactApiConfig();
  if (!config) {
    console.error("Contact API configuration is incomplete.");
    return jsonError(
      "The contact service is not configured yet. Please email me directly.",
      503,
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: profile.email,
      pass: config.appPassword,
    },
  });

  try {
    const result = await transporter.sendMail({
      from: profile.email,
      to: profile.email,
      replyTo: submission.data.email,
      subject: submission.data.subject,
      text: [
        `Name: ${submission.data.name}`,
        `Email: ${submission.data.email}`,
        "",
        submission.data.message,
      ].join("\n"),
    });

    if (!result.accepted.includes(profile.email)) {
      console.error("Gmail SMTP did not accept the portfolio contact message.");
      return jsonError(
        "Gmail could not accept your message. Please email me directly.",
        502,
      );
    }
  } catch (error) {
    console.error("Gmail SMTP failed to send the contact message.", error);
    return jsonError(
      "Gmail could not send your message. Please email me directly.",
      502,
    );
  }

  return NextResponse.json({
    message: "Gmail accepted your message for sending.",
  });
}
