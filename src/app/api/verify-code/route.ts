import connectDB from "@/lib/db";
import UserModel from "@/model/user.model";
import { verifySchema } from "@/schemas/verify.schema";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  await connectDB();

  try {
    const { username, code } = await request.json();

    const decodedUsername = decodeURIComponent(username);

    const user = await UserModel.findOne({ username: decodedUsername });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 200 }
      );
    }

    // zod validation
    const result = verifySchema.safeParse({ verifyCode: code });
    // console.log(result);

    if (!result.success) {
      const verifyCodeError =
        result.error.issues.find((issue) => issue.path.includes("verifyCode"))
          ?.message || "Verification code error";

      return NextResponse.json(
        {
          success: false,
          message: verifyCodeError,
        },
        { status: 400 }
      );
    }

    const isCodeValid = user.verifyCode === code;

    const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date();

    if (isCodeValid && isCodeNotExpired) {
      user.isVerified = true;
      await user.save();

      return NextResponse.json(
        {
          success: true,
          message: "Account verified successfully",
        },
        { status: 200 }
      );
    } else if (!isCodeNotExpired) {
      return NextResponse.json(
        {
          success: false,
          message: "Verification code has expired. Please signup again",
        },
        { status: 400 }
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Incorrect verification code",
        },
        { status: 400 }
      );
    }
  } catch (error) {
    console.log("Error verifying user: ", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error verifying user",
      },
      { status: 500 }
    );
  }
}
