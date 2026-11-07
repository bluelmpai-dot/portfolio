import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

/** This computer's own addresses on the local network, e.g. 192.168.1.20. */
const localNetworkAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((entry) => entry && entry.family === "IPv4" && !entry.internal)
  .map((entry) => entry!.address);

const nextConfig: NextConfig = {
  // The dev badge would sit on top of the section label riding the scroll handle.
  devIndicators: false,
  reactStrictMode: true,
  // Development only: lets a phone on the same Wi-Fi open the preview at this computer's address.
  // Without it the dev server blocks the page's scripts there, and nothing animates.
  allowedDevOrigins: localNetworkAddresses,
};

export default nextConfig;
