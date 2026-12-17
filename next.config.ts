import type { NextConfig } from "next";

import { RESUME_URL } from "./lib/constants";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  redirects() {
    return [
      {
        // Old resume address, kept working for links already shared. Temporary
        // (307) so browsers don't cache it if the file is renamed again.
        source: "/assets/resume.pdf",
        destination: RESUME_URL,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
