import jwt from "jsonwebtoken";
import mongoose from "mongoose";

// Token yalnızca bu algoritmayla imzalanır ve doğrulanır.
// Sabitlenmezse "alg": "none" gibi başlıklarla oynanmaya kapı açık kalır.
export const JWT_ALGORITHM = "HS256";

function unauthorized(res) {
  return res.status(401).json({ error: { message: "Unauthorized" } });
}

// Authorization: Bearer <token> → req.user = { id }
export function auth(req, res, next) {
  const header = req.headers.authorization;
  if (typeof header !== "string" || !header.startsWith("Bearer ")) {
    return unauthorized(res);
  }

  const token = header.slice("Bearer ".length).trim();
  if (!token) return unauthorized(res);

  try {
    // verify: imzayı ve süreyi kontrol eder (decode etmez!)
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: [JWT_ALGORITHM],
    });
    // sub geçerli bir kullanıcı _id'si değilse token'a güvenme
    if (typeof payload.sub !== "string" || !mongoose.isValidObjectId(payload.sub)) {
      return unauthorized(res);
    }
    req.user = { id: payload.sub };
    next();
  } catch {
    // bozuk, başka secret'la imzalanmış ya da süresi dolmuş
    return unauthorized(res);
  }
}
