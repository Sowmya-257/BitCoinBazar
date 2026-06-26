"use client";

import Link from "next/link";
import SpotlightCard from "./SpotlightCard";

export default function WalkInDeskCard() {
  return (
    <SpotlightCard className="calculator-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Title */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
          <span className="badge-pulse" style={{ background: "#10b981", boxShadow: "0 0 10px #10b981", width: "8px", height: "8px", borderRadius: "50%", display: "inline-block" }}></span>
          <span style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em", color: "#10b981" }}>
            Trade Desk Active
          </span>
        </div>
        <h3 style={{ fontSize: "1.4rem", fontWeight: "800", color: "var(--text-primary)", margin: 0 }}>
          Physical Swap Counter
        </h3>
      </div>

      {/* Info Block */}
      <div style={{ background: "rgba(2, 4, 10, 0.4)", border: "1px solid var(--border-glass)", borderRadius: "16px", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
            Office Address
          </label>
          <span style={{ fontSize: "0.95rem", fontWeight: "700", color: "var(--text-primary)" }}>
            206 - 2550 Shaughnessy St,<br />Port Coquitlam, BC
          </span>
        </div>
        
        <div>
          <label style={{ display: "block", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
            Operating Hours
          </label>
          <span style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--text-primary)" }}>
            Mon - Sat: 10:00 AM - 6:00 PM<br />
            <span style={{ color: "var(--text-muted)" }}>Sunday: By Appointment Only</span>
          </span>
        </div>
      </div>

      {/* Settlement Methods */}
      <div>
        <label style={{ display: "block", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "10px" }}>
          Settle Instantly Via
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <span style={{ background: "rgba(255, 255, 255, 0.03)", border: "1px solid var(--border-glass)", borderRadius: "20px", padding: "4px 12px", fontSize: "0.8rem", fontWeight: "700" }}>
            💵 Cash (CAD/USD)
          </span>
          <span style={{ background: "rgba(255, 255, 255, 0.03)", border: "1px solid var(--border-glass)", borderRadius: "20px", padding: "4px 12px", fontSize: "0.8rem", fontWeight: "700" }}>
            📲 e-Transfer
          </span>
          <span style={{ background: "rgba(255, 255, 255, 0.03)", border: "1px solid var(--border-glass)", borderRadius: "20px", padding: "4px 12px", fontSize: "0.8rem", fontWeight: "700" }}>
            🏦 Bank Wire
          </span>
        </div>
      </div>

      {/* CTAs */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
        <Link 
          href="/contact" 
          className="btn btn-primary" 
          style={{ 
            width: "100%", 
            padding: "12px 20px", 
            textAlign: "center",
            display: "block",
            fontSize: "0.9rem"
          }}
        >
          Book Desk Slot
        </Link>
        <a 
          href="https://api.whatsapp.com/send?phone=7785122676" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-secondary" 
          style={{ 
            width: "100%", 
            padding: "12px 20px", 
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            fontSize: "0.9rem",
            border: "1px solid rgba(255, 255, 255, 0.1)"
          }}
        >
          💬 WhatsApp Live Quote
        </a>
      </div>
    </SpotlightCard>
  );
}
