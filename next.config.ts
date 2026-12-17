import type { NextConfig } from "next";

// Old URLs that keep their search value; see docs/redesign/research/01-current-site.md, section 8
const moved: [string, string][] = [
  ["/work", "/projects"],
  ["/fractional-cto", "/cto-experience"],
  ["/talks", "/community"],
  ["/tv", "/"],
  ["/contributions", "/collaborations"],
  ["/packages", "/projects/react-native-image-gallery-swiper"],
  ["/tutorials", "/blog"],
  ["/JonathanSanchez-FullStack-and-Mobile-SoftwareEngineer-Resume-2023.pdf", "/jonathan-sanchez-resume.pdf"],
];

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
