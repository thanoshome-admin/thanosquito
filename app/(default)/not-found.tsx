export default function NotFound() {
  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "48px 24px", textAlign: "center" }}>
      <div>
        <h1 style={{ fontSize: "36px", marginBottom: "12px" }}>Page not found</h1>
        <p style={{ opacity: 0.72, marginBottom: "24px" }}>The page you requested could not be found.</p>
        <a href="/" style={{ display: "inline-flex", padding: "12px 24px", borderRadius: "10px", background: "#0D7E88", color: "#fff", fontWeight: 700, textDecoration: "none" }}>
          Return to Home
        </a>
      </div>
    </main>
  );
}
