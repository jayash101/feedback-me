import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import connectDB from "@/lib/db";
import UserModel from "@/model/user.model";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { User } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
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

  const userId = new mongoose.Types.ObjectId(user._id);

  try {
    // aggregation pipeline
    const user = await UserModel.aggregate([
      { $match: { _id: userId } },

      // unwind is used in array to seperate different elements as seperate objects
      /* 
        {
            "_id": 1,
            "user": "Jois",
            "messages": [
                {"content": "Hello", "createdAt": "2021-01-01"},
                {"content": "World", "createdAt": "2021-01-01"},
            ]
        }

        after unwind
        {
            "_id": 1,
            "user": "Jois",
            "messages": {"content": "Hello", "createdAt": "2021-01-01"}
        },

        {
            "_id": 1,
            "user": "Jois",
            "messages": {"content": "World", "createdAt": "2021-01-01"}
        },
        */
      { $unwind: "$messages" },
      { $sort: { "messages.createdAt": -1 } },
      { $group: { _id: "$_id", messages: { $push: "$messages" } } },
    ]);

    console.log(user, "uvuvuv");

    if (!user || user.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        messages: user[0].messages,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("An unexpected error occurred:", error);

    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}
