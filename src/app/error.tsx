"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex-center" style={{ minHeight: "80vh", flexDirection: "column", padding: "40px", textAlign: "center" }}>
      <div className="card" style={{ maxWidth: "500px", width: "100%", padding: "48px" }}>
        <div style={{ fontSize: "6rem", fontWeight: "900", color: "var(--color-danger)", lineHeight: "1", marginBottom: "20px" }}>
          503
        </div>
        <h3 style={{ fontSize: "1.8rem", marginBottom: "16px" }}>Oh no! Server Error</h3>
        <p style={{ color: "var(--text-muted)", marginBottom: "32px", fontSize: "0.95rem" }}>
          The application encountered an unexpected error. Please try again or refresh the page.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button
            onClick={() => reset()}
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            🔄 Try Again
          </button>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-secondary"
            style={{ width: "100%" }}
          >
            Refresh Page
          </button>
        </div>
      </div>
    </div>
  );
}
