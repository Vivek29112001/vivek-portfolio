import type { NextConfig } from "next";

// Fully static: no server, no database, no API keys to leak or pay for.
const config: NextConfig = {
  output: "export",
  poweredByHeader: false,
  reactStrictMode: true,
};

export default config;
