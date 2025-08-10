import connectDB from "@/lib/db";
import { getServerSession, User } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/auth";
import UserModel from "@/model/user.model";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { messageid: string } }
) {
  const { messageid } = await params;
  console.log(messageid, "msg");

  await connectDB();

  const session = await getServerSession(authOptions);
  const user = session?.user as User;

  if (!session || !user._id) {
    return NextResponse.json(
      {
        success: false,
        message: "User not authenticated",
      },
      { status: 401 }
    );
  }

  try {
    const updatedUser = await UserModel.updateOne(
      { _id: user._id },
      { $pull: { messages: { _id: messageid } } }
    );

    if (updatedUser.modifiedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Message already deleted or not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Message deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting message:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error deleting message",
      },
      { status: 500 }
    );
  }
}
