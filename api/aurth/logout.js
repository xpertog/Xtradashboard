const { cookie, redirect } = require("../../lib/session");
module.exports = (req, res) => redirect(res, "/login", cookie("session", "", 0));
