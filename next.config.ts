import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      { source: "/demo", destination: "/" },
      { source: "/demo/bakery", destination: "/bakery" },
      { source: "/demo/florist", destination: "/florist" },
      { source: "/demo/service", destination: "/service" },
      { source: "/demo/bakery/:path*", destination: "/bakery/:path*" },
      { source: "/demo/florist/:path*", destination: "/florist/:path*" },
      { source: "/demo/service/:path*", destination: "/service/:path*" },
      { source: "/demo/beauty", destination: "/beauty" },
      { source: "/demo/barber", destination: "/barber" },
      { source: "/demo/beauty/:path*", destination: "/beauty/:path*" },
      { source: "/demo/barber/:path*", destination: "/barber/:path*" },
      { source: "/demo/mamin", destination: "/mamin" },
      { source: "/demo/mamin/:path*", destination: "/mamin/:path*" },
      { source: "/demo/elena", destination: "/mamin" },
      { source: "/demo/elena/:path*", destination: "/mamin/:path*" },
      { source: "/elena", destination: "/mamin" },
      { source: "/elena/:path*", destination: "/mamin/:path*" },
      { source: "/api/demo/leads", destination: "/api/leads" },
    ];
  },
};

export default nextConfig;
