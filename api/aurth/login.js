const crypto = require("crypto");
const { CLIENT_ID, REDIRECT_URI } = require("../../lib/config");
const { cookie, redirect } = require("../../lib/session");

module.exports = (req, res) => {
  const state = crypto.randomBytes(16).toString("hex");
  const q = new URLSearchParams({
    client_id: CLIENT_ID, redirect_uri: REDIRECT_URI, response_type: "code", scope: "identify", state,
  });
  redirect(res, `https://discord.com/oauth2/authorize?${q}`, cookie("state", state, 600));
};
