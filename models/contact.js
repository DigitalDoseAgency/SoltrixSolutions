import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    company: {
      type: String,
      trim: true,
    },
    tag: {
      type: String,
      trim: true,
      required: true,
    },
    subject: {
      type: String,
    },
    message: {
      type: String,
    },
    status: {
      type: String,
      enum: ["unread", "read", "resolved", "archived"],
      default: "unread",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Contact ||
  mongoose.model("Contact", ContactSchema);
