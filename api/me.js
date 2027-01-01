const { readSession } = require("../lib/session");

module.exports = async (req, res) => {
  const user = readSession(req);
  if (!user) return res.status(401).json({ error: "Please log in." });
  try {
    const r = await fetch(`${process.env.BOT_API_URL}/api/guilds`, {
      headers: { Authorization: `Bearer ${process.env.DASHBOARD_API_KEY}`, "X-User-Id": user.id },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`bot API ${r.status}`);
    res.json({ name: user.name, guilds: await r.json() });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: "Can’t reach the bot right now. Try again in a minute." });
  }
};
