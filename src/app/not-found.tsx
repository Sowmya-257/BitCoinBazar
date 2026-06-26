import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex-center" style={{ minHeight: "80vh", flexDirection: "column", padding: "40px", textAlign: "center" }}>
      <div className="card" style={{ maxWidth: "500px", width: "100%", padding: "48px" }}>
        <div style={{ fontSize: "6rem", fontWeight: "900", color: "var(--color-primary)", lineHeight: "1", marginBottom: "20px" }}>
          404
        </div>
        <h3 style={{ fontSize: "1.8rem", marginBottom: "16px" }}>oops! Page Not Found</h3>
        <p style={{ color: "var(--text-muted)", marginBottom: "32px", fontSize: "0.95rem" }}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link href="/" className="btn btn-primary" style={{ width: "100%" }}>
          Go to Homepage
        </Link>
      </div>
    </div>
  );
}
