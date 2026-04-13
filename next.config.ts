import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    qualities: [75, 90, 95, 100],
    localPatterns: [
      { pathname: "/hero-studio-illustration.png", search: "" },
      { pathname: "/brands/**", search: "" },
      { pathname: "/*.svg", search: "" },
    ],
  },
};

export default nextConfig;
