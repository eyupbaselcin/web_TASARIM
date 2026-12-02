import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

async function runSeed() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error("MONGODB_URI ortam degiskeni tanimli degil.");
    process.exit(1);
  }

  let exitCode = 0;
  try {
    await mongoose.connect(mongoUri);

    // 1. Etkinlikleri ve kullanıcıları temizle
    await Event.deleteMany({});
    await User.deleteMany({});

    // 2. Seed kullanıcısı: parolası rastgele, veritabanında yalnızca hash'i durur
    const randomPassword = crypto.randomBytes(24).toString("hex");
    const seedUser = await User.create({
      name: "Seed Kullanıcısı",
      email: "seed@kampus.local",
      passwordHash: await bcrypt.hash(randomPassword, 10),
    });

    // 3-4. Bütün etkinliklerin sahibi seed kullanıcısı
    await Event.insertMany(seedEvents.map((e) => ({ ...e, owner: seedUser._id })));
    console.log(`${seedEvents.length} etkinlik eklendi`);
  } catch (error) {
    console.error("Seed hatasi:", error.message);
    exitCode = 1;
  } finally {
    await mongoose.disconnect();
    process.exit(exitCode);
  }
}

runSeed();
