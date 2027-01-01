const { CLIENT_ID, REDIRECT_URI } = require("../../lib/config");
const { readCookie, createSession, redirect } = require("../../lib/session");

module.exports = async (req, res) => {
  try {
    const { code, state } = req.query;
    if (!code || !state || state !== readCookie(req, "state")) return redirect(res, "/login?error=1");
    const token = await fetch("https://discord.com/api/v10/oauth2/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: CLIENT_ID, client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI,
      }),
    }).then((r) => r.json());
    if (!token.access_token) return redirect(res, "/login?error=1");
    const user = await fetch("https://discord.com/api/v10/users/@me", {
      headers: { Authorization: `Bearer ${token.access_token}` },
    }).then((r) => r.json());
    if (!user.id) return redirect(res, "/login?error=1");
    redirect(res, "/dashboard", createSession({ id: user.id, name: user.global_name || user.username }));
  } catch (e) {
    console.error(e);
    redirect(res, "/login?error=1");
  }
};
