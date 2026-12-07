import type { NextConfig } from "next";

// La máscara actúa como proxy transparente hacia la aplicación real.
// El navegador permanece en https://mascara-lisea.vercel.app: el enlace real
// (34-67-11-70.sslip.io) nunca aparece en la barra de direcciones ni en el HTML.
const APP = "https://34-67-11-70.sslip.io";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      // beforeFiles: se aplica antes de cualquier página del proyecto, de modo que
      // TODO el tráfico se reenvía a la app. El filtro de dispositivos vive en proxy.ts.
      beforeFiles: [{ source: "/:path*", destination: `${APP}/:path*` }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
