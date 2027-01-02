import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old URLs of renamed stones, so shared links and search results keep working.
  async redirects() {
    return [
      { source: "/categories/hin-form", destination: "/categories/hin-show", permanent: true },
      { source: "/products/form-dam", destination: "/products/show-cho-ru-dam", permanent: true },
      { source: "/products/form-lueang", destination: "/products/show-cho-ru-lueang", permanent: true },
      { source: "/products/form-pla-bu-thong", destination: "/products/show-pla-bu-thong", permanent: true },
      { source: "/products/form-mangkon", destination: "/products/show-mangkon", permanent: true },
      { source: "/products/kab-pakchong-lueang", destination: "/products/kab-phaen-bang-lueang", permanent: true },
      { source: "/products/kab-pakchong-dam", destination: "/products/kab-phaen-bang-dam", permanent: true },
      { source: "/products/kab-thaeng", destination: "/products/hin-thaeng", permanent: true },
    ];
  },
};

export default nextConfig;
