const crypto = require("crypto");
const secret = () => {
  const s = process.env.SESSION_SECRET || "";
  if (s.length < 32) throw new Error("SESSION_SECRET must be 32+ characters");
  return s;
};
const sign = (v) => crypto.createHmac("sha256", secret()).update(v).digest("base64url");

const cookie = (name, value, maxAge) =>
  `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

const readCookie = (req, name) =>
  (req.headers.cookie || "").split("; ").find((c) => c.startsWith(name + "="))?.slice(name.length + 1);

function createSession(user) {
  const body = Buffer.from(JSON.stringify({ ...user, exp: Date.now() + 7 * 864e5 })).toString("base64url");
  return cookie("session", `${body}.${sign(body)}`, 7 * 86400);
}

function readSession(req) {
  const [body, mac] = (readCookie(req, "session") || "").split(".");
  if (!body || !mac) return null;
  const a = Buffer.from(mac), b = Buffer.from(sign(body));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const data = JSON.parse(Buffer.from(body, "base64url"));
  return data.exp > Date.now() ? data : null;
}

const redirect = (res, to, cookies) => {
  if (cookies) res.setHeader("Set-Cookie", cookies);
  res.writeHead(302, { Location: to });
  res.end();
};

module.exports = { cookie, readCookie, createSession, readSession, redirect };
