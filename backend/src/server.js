import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

// JWT ayarları yoksa hemen dur: yedek (sabit) secret kullanılmaz
for (const key of ["JWT_SECRET", "JWT_EXPIRES_IN"]) {
  if (!process.env[key]) {
    console.error(`${key} ortam degiskeni (.env) tanimli degil.`);
    process.exit(1);
  }
}

const PORT = process.env.PORT || 3000;

// Önce veritabanı, sonra sunucu
try {
  await connectDatabase();
  app.listen(PORT, () =>
    console.log(`API: http://localhost:${PORT}`));
} catch (err) {
  console.error(`Bağlanılamadı: ${err.message}`);
  process.exit(1);
}
