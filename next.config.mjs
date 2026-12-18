/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // One English page (/free-audit) and one Portuguese page (/free-audit-br).
  // Old URLs (live in emails, SMS, ads) redirect here; query strings/UTMs are preserved.
  async redirects() {
    return [
      { source: "/growth-team", destination: "/free-audit", permanent: true },
      { source: "/growth-team-tsl", destination: "/free-audit", permanent: true },
      { source: "/free-audit-growth-team", destination: "/free-audit", permanent: true },
      { source: "/free-audit2", destination: "/free-audit", permanent: true },
      { source: "/free-audit-2", destination: "/free-audit", permanent: true },
      { source: "/freeaudit", destination: "/free-audit", permanent: true },
      { source: "/freeaudit2", destination: "/free-audit", permanent: true },
      { source: "/freeaudit-2", destination: "/free-audit", permanent: true },
      { source: "/lp2", destination: "/free-audit", permanent: true },
      { source: "/lp2-b", destination: "/free-audit", permanent: true },
      { source: "/v2", destination: "/free-audit", permanent: true },
      { source: "/vsl-b", destination: "/free-audit", permanent: true },
      { source: "/tsl-b", destination: "/free-audit", permanent: true },
      { source: "/rarityaudit", destination: "/free-audit", permanent: true },
      { source: "/rarityaudit2", destination: "/free-audit", permanent: true },
      { source: "/rarity-landing-page-02", destination: "/free-audit", permanent: true },
      { source: "/2", destination: "/free-audit", permanent: true },
      { source: "/3", destination: "/free-audit", permanent: true },
      { source: "/4", destination: "/free-audit", permanent: true },
      { source: "/tsl", destination: "/free-audit", permanent: true },
      { source: "/text", destination: "/free-audit", permanent: true },
      { source: "/audit", destination: "/free-audit", permanent: true },
      { source: "/free-audit-growth-team-br", destination: "/free-audit-br", permanent: true },
    ];
  },
};

export default nextConfig;
