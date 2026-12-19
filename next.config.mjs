/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // One English page (/) and one Portuguese page (/br); analytics at /admin/analytics.
  // Old URLs (live in emails, SMS, ads) redirect here; query strings/UTMs are preserved.
  async redirects() {
    return [
      { source: "/growth-team", destination: "/", permanent: true },
      { source: "/growth-team-tsl", destination: "/", permanent: true },
      { source: "/free-audit-growth-team", destination: "/", permanent: true },
      { source: "/free-audit", destination: "/", permanent: true },
      { source: "/free-audit-br", destination: "/br", permanent: true },
      { source: "/free-audit2", destination: "/", permanent: true },
      { source: "/free-audit-2", destination: "/", permanent: true },
      { source: "/freeaudit", destination: "/", permanent: true },
      { source: "/freeaudit2", destination: "/", permanent: true },
      { source: "/freeaudit-2", destination: "/", permanent: true },
      { source: "/lp2", destination: "/", permanent: true },
      { source: "/lp2-b", destination: "/", permanent: true },
      { source: "/v2", destination: "/", permanent: true },
      { source: "/vsl-b", destination: "/", permanent: true },
      { source: "/tsl-b", destination: "/", permanent: true },
      { source: "/rarityaudit", destination: "/", permanent: true },
      { source: "/rarityaudit2", destination: "/", permanent: true },
      { source: "/rarity-landing-page-02", destination: "/", permanent: true },
      { source: "/2", destination: "/", permanent: true },
      { source: "/3", destination: "/", permanent: true },
      { source: "/4", destination: "/", permanent: true },
      { source: "/tsl", destination: "/", permanent: true },
      { source: "/text", destination: "/", permanent: true },
      { source: "/audit", destination: "/", permanent: true },
      { source: "/free-audit-growth-team-br", destination: "/br", permanent: true },
    ];
  },
};

export default nextConfig;
