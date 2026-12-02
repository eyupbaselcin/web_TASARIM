import "dotenv/config";
import mongoose from "mongoose";
import { Event } from "./models/event-model.js";
import { seedEvents } from "./data/seed-events.js";

async function runSeed() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error("MONGODB_URI ortam degiskeni tanimli degil.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    await Event.deleteMany({});
    await Event.insertMany(seedEvents.map((e) => ({ ...e })));
    console.log(`${seedEvents.length} etkinlik eklendi`);
  } catch (error) {
    console.error("Seed hatasi:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

runSeed();
