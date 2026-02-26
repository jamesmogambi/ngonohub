// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "static-eu-cdn.eporner.com",
//         port: "",
//         pathname: "/thumbs/static/**",
//         search: "",
//       },
//       {
//         protocol: "https",
//         hostname: "iptn.m3pd.com",
//         port: "",
//         pathname: "/media/tn/**",
//         search: "",
//       },
//       {
//         protocol: "https",
//         hostname: "www.rahaporn.com",
//         // port: "",
//         // pathname: "",
//         // search: "",
//       },

//       {
//         protocol: "https",
//         hostname: "img.clerk.com",
//       },
//       {
//         protocol: "https",
//         hostname: "images.clerk.dev",
//       },
//       {
//         protocol: "https",
//         hostname: "in-porn.s3.us-east-1.amazonaws.com",
//       },
//       {
//         protocol: "https",
//         hostname: "image.mux.com",
//       },
//     ],
//   },
//   eslint: {
//     // Warning: This allows production builds to successfully complete even if
//     // your project has ESLint errors.
//     ignoreDuringBuilds: true,
//   },
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static-eu-cdn.eporner.com",
        port: "",
        pathname: "/thumbs/static/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "iptn.m3pd.com",
        port: "",
        pathname: "/media/tn/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "www.rahaporn.com",
        // port: "",
        // pathname: "",
        // search: "",
      },
      {
        protocol: "https",
        hostname: "img.clerk.com",
      },
      {
        protocol: "https",
        hostname: "images.clerk.dev",
      },
      {
        protocol: "https",
        hostname: "in-porn.s3.us-east-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "image.mux.com",
      },
      // ADD THIS - Missing Mux streaming domain for images
      {
        protocol: "https",
        hostname: "stream.mux.com",
      },
    ],
  },

  // async headers() {
  //   return [
  //     {
  //       source: "/(.*)",
  //       headers: [
  //         {
  //           key: "Content-Security-Policy",
  //           value: "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:;",
  //         },
  //       ],
  //     },
  //   ];
  // },

  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
