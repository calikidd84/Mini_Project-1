/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    const cspDirectives = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data: https://fonts.googleapis.com https://fonts.gstatic.com",
      "connect-src 'self'",
    ];

    if (process.env.NODE_ENV !== 'production') {
      // React dev mode requires eval for enhanced debugging.
      cspDirectives[1] = "script-src 'self' 'unsafe-inline' 'unsafe-eval'";
    }

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspDirectives.join("; "),
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;