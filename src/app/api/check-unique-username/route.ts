import connectDB from "@/lib/db";
import UserModel from "@/model/user.model";
import { usernameValidation } from "@/schemas/signup.schema";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";

const usernameQuerySchema = z.object({
  username: usernameValidation,
});

export async function GET(request: NextRequest) {
  await connectDB();

  try {
    const { searchParams } = new URL(request.url);
    const queryParam = {
      username: searchParams.get("username"),
    };

    // zod validation
    const result = usernameQuerySchema.safeParse(queryParam);

    // console.log(result.data);

    if (!result.success) {
      const usernameError =
        result.error.issues.find((issue) => issue.path.includes("username"))
          ?.message || "Invalid username";

      return NextResponse.json(
        {
          success: false,
          message: usernameError,
        },
        { status: 400 }
      );
    }

    const { username } = result.data;

    const existingVerifiedUser = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingVerifiedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Username is already taken",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Username is available",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error checking username:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error checking username",
      },
      { status: 500 }
    );
  }
}
