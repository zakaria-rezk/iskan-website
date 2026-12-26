/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    return [
      { source: "/listings/al-qiyadat", destination: "/listings/al-qiyadat-studio", permanent: false },
      { source: "/en/listings/al-qiyadat", destination: "/en/listings/al-qiyadat-studio", permanent: false },
    ];
  },
};

export default nextConfig;
