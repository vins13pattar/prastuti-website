# Website analytics

The production Vite build loads Cloudflare Web Analytics from `src/analytics.ts` only on `vinodspattar.in` and only when `VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN` is set as a GitHub Actions variable. The value is a public browser beacon token, not a secret.

Configure it with `gh variable set VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN --repo vins13pattar/prastuti-website --body "<token>"`; remove the variable to disable tracking. The integration records Cloudflare's standard page views only, adds no user identifiers or custom event data, and does not run in Vite development. After deployment, confirm page views in the Cloudflare Web Analytics dashboard.
