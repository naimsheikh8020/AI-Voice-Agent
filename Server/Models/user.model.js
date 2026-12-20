import mongoose from "mongoose";

const pageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    path: { type: String, required: true, trim: true, maxlength: 500 },
    keywords: { type: [String], default: [] },
  },
  { _id: false }
);

const knowledgeEntrySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "",
    },
    content: {
      type: String,
      required: true,
      maxlength: 10000,
    },
    sourceTitle: { type: String, default: "" },
    sourceType: { type: String, default: "website" },
    sourceUrl: { type: String, default: "" },
    publishedAt: { type: Date, default: null },
    keywords: { type: [String], default: [] },
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: { type: String, required: true, select: false },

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
    businessDescription: { type: String, default: "", maxlength: 2000 },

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

    enableVoice: { type: Boolean, default: true },
    enableNavigation: { type: Boolean, default: true },

    pages: {
      type: [pageSchema],
      default: [],
      validate: {
        validator: (p) => p.length <= 100,
        message: "Max 100 pages",
      },
    },

    knowledgeBase: {
      type: [knowledgeEntrySchema],
      default: [],
      validate: {
        validator: (entries) => entries.length <= 200,
        message: "Maximum 200 knowledge entries allowed.",
      },
    },

    geminiApiKeyEncrypted: { type: String, default: null, select: false },
    geminiStatus: {
      type: String,
      enum: ["active", "quota_exceeded", "invalid", "not_configured"],
      default: "not_configured",
    },

    totalMessages: { type: Number, default: 0, min: 0 },
    plan: { type: String, enum: ["free", "pro"], default: "free" },
    requestLimit: { type: Number, default: 100, min: 0 },
    proExpiresAt: { type: Date, default: null },
    isSetUpComplete: { type: Boolean, default: false },

    refreshTokenHash: { type: String, default: null, select: false },
    refreshTokenExpiresAt: { type: Date, default: null, select: false },
    resetPasswordTokenHash: { type: String, default: null, select: false },
    resetPasswordExpiresAt: { type: Date, default: null, select: false },
    resetOtpHash: { type: String, default: null, select: false },
    resetOtpExpiresAt: { type: Date, default: null, select: false },
    resetOtpAttempts: { type: Number, default: 0, select: false },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model("User", userSchema);