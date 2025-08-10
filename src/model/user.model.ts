import mongoose, { Schema, model, Document, models } from "mongoose";

export interface Message extends Document {
  content: string;
  createdAt: Date;
}

export interface User extends Document {
  username: string;
  password: string;
  email: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
  isVerified: boolean;
  isAcceptingMessage: boolean;
  messages: Message[];
}

const messageSchema: Schema<Message> = new Schema({
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

const userSchema: Schema<User> = new Schema({
  username: {
    type: String,
    unique: true,
    trim: true,
    required: [true, "Username is required"],
  },

  password: {
    type: String,
    required: [true, "Password is required"],
    match: [
      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
      "Password must have at least one uppercase, one symbol, one letter and must be at least 8 characters long",
    ],
  },

  email: {
    type: String,
    unique: true,
    required: [true, "Email address is required"],
    match: [/\b[\w\.-]+@[\w\.-]+\.\w{2,4}\b/, "Please use a valid email"],
  },

  verifyCode: {
    type: String,
    required: [true, "Verification code is required"],
  },

  verifyCodeExpiry: {
    type: Date,
    required: [true, "Verification code expiry date is required"],
  },

  isVerified: {
    type: Boolean,
    default: false,
  },

  isAcceptingMessage: {
    type: Boolean,
    default: true,
  },

  //   multiple messages
  messages: [messageSchema],
});

const UserModel =
  (models.User as mongoose.Model<User>) || model<User>("User", userSchema);

export default UserModel;
