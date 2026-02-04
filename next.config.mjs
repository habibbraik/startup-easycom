/** @type {import('next').NextConfig} */

export default {
  /* config options here */
  experimental: {
    allowedDevOrigins: ['http://localhost:3000'], // أو البورت اللي شغال عليه
  },
  // experimental: {
  //   allowedDevOrigins: ['https://03b7-197-206-96-146.ngrok-free.app'],
  // },
  reactStrictMode: true,
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'scontent.cdninstagram.com',
          },
          {
            protocol: 'https',
            hostname: 'scontent.falg4-1.fna.fbcdn.net',
          },
          {
            protocol: 'https',
            hostname: 'scontent.forn2-1.fna.fbcdn.net',
          },
          {
            protocol: 'https',
            hostname: 'instagram.fcfk1-1.fna.fbcdn.net',
          },
          {
            protocol: 'https',
            hostname: 'scontent.fcfk1-1.fna.fbcdn.net',
          },

        ],
      },
  domains: [
    'uploadthing.com',
    'utfs.io',
    'img.clerk.com',
    'subdomain',
    'files.stripe.com',
  ],
};

// export default nextConfig;


// next.config.js
// export default {

// };
