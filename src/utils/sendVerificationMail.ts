"use server";

import { resend } from "@/lib/resend";
import { EmailTemplate } from "../../emails/email-template";
import { ApiResponse } from "@/types/ApiResponse";

export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string
): Promise<ApiResponse> {
  try {
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "FeedbackMe | Verification Code",
      react: EmailTemplate({ username: username, otp: verifyCode }),
    });

    if (error) {
      console.log(error);

      return {
        success: false,
        message: `Failed to send verification email: ${error}`,
      };
    }

    return {
      success: true,
      message: "Verification email send successfully",
      data,
    };

    return { success: true, message: "Verification email sent successfully" };
  } catch (error) {
    console.error("Error sending verification email:", error);
    return { success: false, message: "Failed to send verification email" };
  }
}
