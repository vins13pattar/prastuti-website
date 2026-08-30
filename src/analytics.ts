const token = import.meta.env.VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN;

if (
  import.meta.env.PROD &&
  token &&
  window.location.hostname === "vinodspattar.in"
) {
  const beacon = document.createElement("script");
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.dataset.cfBeacon = JSON.stringify({ token });
  beacon.defer = true;
  document.head.appendChild(beacon);
}
