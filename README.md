# Xtra dashboard: Vercel setup
1. Ye folder Vercel par deploy karo (framework: Other, build command khali).
2. Environment variables:
   - REDIRECT_URI           (https://<project>.vercel.app/api/auth/callback, domain lagne par badlo)
   - DISCORD_CLIENT_SECRET  (Developer Portal > OAuth2)
   - SESSION_SECRET         (32+ random characters)
   - BOT_API_URL            (jaise https://api.xtradev.in, end me / nahi)
   - DASHBOARD_API_KEY      (bot ke .env wali same key)
3. Developer Portal > OAuth2 > Redirects me add karo:
   https://dash.xtradev.in/api/auth/callback
4. Vercel > Domains me dash.xtradev.in add karo.
