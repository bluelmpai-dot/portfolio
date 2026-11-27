import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

/** This computer's own addresses on the local network, e.g. 192.168.1.20. */
const localNetworkAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((entry) => entry && entry.family === "IPv4" && !entry.internal)
  .map((entry) => entry!.address);

const isDev = process.env.NODE_ENV !== "production";

/**
 * What the browser may load. Everything comes from this site: no outside scripts, fonts or images.
 * Inline scripts stay allowed because Next.js and the theme script (set before first paint) use them;
 * the dev server also needs eval and a live-reload socket.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  // No other site may show this one in a frame (stops clickjacking).
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  // HTTPS only, for two years, on every subdomain.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site uses none of these, so no page on it can ask for them.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  // The dev badge would sit on top of the section label riding the scroll handle.
  devIndicators: false,
  reactStrictMode: true,
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  // Development only: lets a phone on the same Wi-Fi open the preview at this computer's address.
  // Without it the dev server blocks the page's scripts there, and nothing animates.
  allowedDevOrigins: localNetworkAddresses,
  // The site is one page now: the old page addresses land on their sections.
  async redirects() {
    return [
      { source: "/work", destination: "/#work", permanent: false },
      { source: "/playground", destination: "/#play", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      // Tinto was redesigned and renamed OrangeColor.
      { source: "/work/tinto", destination: "/work/orange-color", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
