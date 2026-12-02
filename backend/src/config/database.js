import mongoose from "mongoose";
import { Event } from "../models/event-model.js";
import { seedEvents } from "../data/seed-events.js";

export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI ortam degiskeni (.env) tanimli degil.",
    );
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB bağlandı");

  if ((await Event.countDocuments()) === 0) {
    await Event.insertMany(seedEvents.map((e) => ({ ...e })));
    console.log(`${seedEvents.length} etkinlik eklendi`);
  }
}
