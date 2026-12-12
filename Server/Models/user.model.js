
import mongoose from "mongoose";

const pageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    path: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    keywords: {
      type: [String],
      default: [],
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },

    assistantName: {
      type: String,
      default: "Trivexa AI",
      trim: true,
      maxlength: 100,
    },

    businessName: {
      type: String,
      default: "",
      trim: true,
      maxlength: 150,
    },

    businessType: {
      type: String,
      default: "",
      trim: true,
      maxlength: 100,
    },

    businessDescription: {
      type: String,
      default: "",
      maxlength: 2000,
    },

    tone: {
      type: String,
      enum: ["friendly", "professional", "sales"],
      default: "friendly",
    },

    theme: {
      type: String,
      enum: ["light", "dark", "glass", "neon"],
      default: "dark",
    },

    enableVoice: {
      type: Boolean,
      default: true,
    },

    pages: {
      type: [pageSchema],
      default: [],
      validate: {
        validator: (pages) => pages.length <= 100,
        message: "Maximum 100 pages allowed.",
      },
    },

    enableNavigation: {
      type: Boolean,
      default: true,
    },

    // Store an encrypted API key, not plaintext.
    geminiApiKeyEncrypted: {
      type: String,
      default: null,
      select: false,
    },

    geminiStatus: {
      type: String,
      enum: ["active", "quota_exceeded", "invalid", "not_configured"],
      default: "not_configured",
    },

    totalMessages: {
      type: Number,
      default: 0,
      min: 0,
    },

    plan: {
      type: String,
      enum: ["free", "pro"],
      default: "free",
    },

    requestLimit: {
      type: Number,
      default: 100,
      min: 0,
    },

    proExpiresAt: {
      type: Date,
      default: null,
    },

    isSetUpComplete: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const User = mongoose.model("User", userSchema);

export default User;
