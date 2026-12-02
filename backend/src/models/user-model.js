import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,     // aynı e-postayla iki hesap olmasın
      lowercase: true,  // "Ayse@X.com" = "ayse@x.com"
      trim: true,
    },
    passwordHash: { type: String, required: true }, // düz parola asla yazılmaz
  },
  {
    timestamps: true,
    // JSON'a çevrilirken hash ve __v hiçbir yanıta sızmasın
    toJSON: {
      transform(doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  },
);

export const User = mongoose.model("User", userSchema);
