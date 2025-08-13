// // import type { NextConfig } from "next";

// // const nextConfig: NextConfig = {
// //   /* config options here */
// //   reactStrictMode: false,
// //    images: {
// //     domains: ['qready-api.deployment-uat.com'],
// //   },
// // };

// // export default nextConfig;
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   reactStrictMode: false,
//   images: {
//     domains: ["qready-api.deployment-uat.com"],
//   },
//   typescript: {
//     // ✅ Allow production builds even if there are type errors (e.g., unused vars)
//     ignoreBuildErrors: true,
//   },
//   eslint: {
//     ignoreDuringBuilds: true, // Ye option build ke dauran ESLint errors ko ignore karega
//   },
//   devIndicators: {
//     errorOverlay: false, // Ye error overlay ko disable kar dega
//   },
// };

// export default nextConfig;
import type { NextConfig } from "next";
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true", // Bundle analysis ko tab enable kare jab ANALYZE env variable true ho
});

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    domains: ["qready-api.deployment-uat.com"],
  },
  typescript: {
    ignoreBuildErrors: true, // Production builds mein type errors ko ignore karna
  },
  eslint: {
    ignoreDuringBuilds: true, // Build ke dauran ESLint errors ko ignore karna
  },
  devIndicators: {
    errorOverlay: false, // Error overlay ko disable karna
  },
  
};

export default withBundleAnalyzer(nextConfig);
