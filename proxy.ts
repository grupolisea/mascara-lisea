import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Solo Android e iOS. iPadOS 13+ se presenta como "Macintosh" pero incluye "Mobile".
const ES_MOVIL = /Android|iPhone|iPad|iPod|Mobile/i;

const PAGINA_NO_MOVIL = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Grupo Lisea · Solo dispositivos móviles</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: #09090b; color: #f4f4f5; padding: 24px;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  .caja { max-width: 420px; text-align: center; }
  .logo { width: 84px; height: 84px; margin: 0 auto 22px; }
  h1 { color: #eab308; font-size: 20px; letter-spacing: .08em; text-transform: uppercase; margin: 0 0 14px; }
  p { line-height: 1.65; color: #d4d4d8; margin: 0 0 14px; font-size: 15px; }
  .nota { color: #a1a1aa; font-size: 13px; margin-top: 22px; }
  .linea { height: 1px; background: linear-gradient(90deg, transparent, #eab30855, transparent); margin: 22px 0; }
</style>
</head>
<body>
  <div class="caja">
    <svg class="logo" viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill="#09090b"/>
      <path d="M50 20 L70 35 L70 65 L50 80 L30 65 L30 35 Z" fill="none" stroke="#eab308" stroke-width="3"/>
      <path d="M50 35 L60 42 L60 58 L50 65 L40 58 L40 42 Z" fill="#eab308"/>
    </svg>
    <h1>Acceso solo desde celular</h1>
    <p>Esta aplicación de <strong>Grupo Lisea</strong> únicamente puede abrirse desde un
       dispositivo <strong>Android</strong> o <strong>iPhone</strong>.</p>
    <p>Abre el enlace en tu teléfono para continuar.</p>
    <div class="linea"></div>
    <p class="nota">Si necesitas acceder desde una computadora, solicita apoyo a tu
       administrador de fraccionamiento.</p>
  </div>
</body>
</html>`;

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") || "";
  const ruta = request.nextUrl.pathname;

  // El script del service worker lo pide el navegador por su cuenta y puede llegar
  // sin el User-Agent del dispositivo. Es sólo un archivo de texto: se deja pasar
  // siempre, y el bloqueo de computadoras sigue aplicando a las páginas.
  if (ruta === "/sw.js") {
    return NextResponse.next();
  }

  if (ES_MOVIL.test(userAgent)) {
    // Pasa: el rewrite de next.config.ts lo envía a la aplicación real.
    return NextResponse.next();
  }

  return new NextResponse(PAGINA_NO_MOVIL, {
    status: 403,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
      "x-frame-options": "DENY",
    },
  });
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
