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
    timestamps: true, // createdAt, updatedAt veritabanında tutulur
    // JSON'a çevrilirken hash ve __v hiçbir yanıta sızmasın.
    // Yanıt sözleşmedeki gibi yalnızca { _id, name, email } olsun.
    toJSON: {
      transform(doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        delete ret.createdAt;
        delete ret.updatedAt;
        return ret;
      },
    },
  },
);

export const User = mongoose.model("User", userSchema);
