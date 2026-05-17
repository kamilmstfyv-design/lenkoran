/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "cdn.touryup.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org", // Wikipedia üçün yeni əlavə
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com", // Google şəkilləri üçün yeni icazə
      },
    ],
  },
};

export default nextConfig;
