import mongoose from "mongoose";

export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI ortam degiskeni (.env) tanimli degil.",
    );
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB bağlandı");
  // Örnek veri artık yalnızca "npm run seed" ile eklenir (owner gerektiği için)
}
