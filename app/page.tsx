// Este proyecto es únicamente un proxy hacia la aplicación real (ver next.config.ts).
// Ninguna página del proyecto se muestra: el rewrite de beforeFiles reenvía todo el
// tráfico a la app. Este componente es solo el punto de entrada requerido por Next.js.
export default function Inicio() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#09090b",
        color: "#eab308",
        fontFamily: "system-ui, -apple-system, sans-serif",
        textAlign: "center",
        padding: 24,
      }}
    >
      <p>Grupo Lisea</p>
    </main>
  );
}
