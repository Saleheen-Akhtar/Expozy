/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#craft", permanent: false },
      { source: "/our-services", destination: "/#collections", permanent: false },
      { source: "/our-branches", destination: "/#visit", permanent: false },
      { source: "/testimonials", destination: "/#reviews", permanent: false },
      { source: "/contact-us", destination: "/#book", permanent: false },
      {
        source: "/our-services/:branch(expozy-tailored-culture|expozy-creations|expozy-house-of-fabric|expozy-designer-boutique)",
        destination: "/our-branches/:branch/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
