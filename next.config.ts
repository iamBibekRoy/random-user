import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	reactCompiler: true,
	typedRoutes: true,
	images: {
		remotePatterns: [new URL("https://randomuser.me/api/**")],
	},
};

export default nextConfig;
