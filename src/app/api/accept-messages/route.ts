"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import connectDB from "@/lib/db";
import UserModel from "@/model/user.model";
import { User } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  await connectDB();

  const session = await getServerSession(authOptions);

  const user = session?.user as User;

  if (!session || !session.user) {
    return NextResponse.json(
      {
        success: false,
        message: "User not authenticated",
      },
      { status: 401 }
    );
  }

  const userId = user._id;
  console.log(userId, "ididid");

  const { acceptMessages } = await request.json();

  try {
    // const updatedUser = await UserModel.findByIdAndUpdate(
    //   userId,
    //   { isAcceptingMessages: acceptMessages },
    //   // { new: true }
    // );

    const updatedUser = await UserModel.findById(userId);

    if (!updatedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to update user status to accept messages",
        },
        { status: 400 }
      );
    }

    updatedUser.isAcceptingMessage = acceptMessages;

    await updatedUser.save();

    return NextResponse.json(
      {
        success: true,
        message: "Status to accept message updated successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to update user status to accept messages", error);
    return NextResponse.json(
      {
        sucess: false,
        message: "Failed to update user status to accept messages",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  await connectDB();

  const session = await getServerSession(authOptions);

  const user = session?.user as User;
  // console.log(user, "uuuuuu");

  if (!session || !session.user) {
    return NextResponse.json(
      {
        success: false,
        message: "User not authenticated",
      },
      { status: 401 }
    );
  }

  const userId = user._id;
  // console.log(user._id, "uid");

  try {
    const foundUser = await UserModel.findById(userId);

    // console.log(foundUser, "iuser");

    if (!foundUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        isAcceptingMessages: foundUser.isAcceptingMessage,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to fetch message accepting status:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch message accepting status",
      },
      { status: 500 }
    );
  }
}
