"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import SpotlightCard from "@/components/SpotlightCard";

export default function Pricing() {
  const tiers = [
    {
      name: "Retail Trade",
      range: "$50 - $500",
      fee: "5.5%",
      popularity: "",
      features: [
        "In-person secure desk trade",
        "Interac e-Transfer, Cash, Wires",
        "Basic wallet setup support",
        "General AML transaction check",
        "Instant settlement receipt"
      ]
    },
    {
      name: "Pro Trader",
      range: "$501 - $1,000",
      fee: "5.0%",
      popularity: "",
      features: [
        "Everything in Retail Trade",
        "Cold storage wallet config",
        "Live exchange spot pricing",
        "Flexible currency combinations",
        "Immediate support lines"
      ]
    },
    {
      name: "Premium Desk",
      range: "$1,001 - $3,000",
      fee: "4.5%",
      popularity: "Popular",
      features: [
        "Everything in Pro Trader",
        "Private VIP office trading room",
        "Priority queue processing",
        "Dedicated trade coordinator",
        "Custom cash escrow protection"
      ]
    },
    {
      name: "Institution OTC",
      range: "$3,001 - $9,700",
      fee: "4.0%",
      popularity: "Best Value",
      features: [
        "Everything in Premium Desk",
        "Custom private rate settlements",
        "Large volume liquidity channels",
        "Extended AML guidance policy",
        "Direct trade wire transfers"
      ]
    }
  ];

  return (
    <div>
      {/* Pricing Section */}
      <section className="section" style={{ padding: "120px 0 80px" }}>
        <div className="container">
          
          <ScrollReveal variant="fade-up" className="section-header" style={{ marginBottom: "50px" }}>
            <span className="tag">TRANSACTION FEES</span>
            <h2>Transparent Pricing</h2>
            <p style={{ marginTop: "16px", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
              Bitcoin Bazaar offers highly competitive tiers with zero hidden markups. We charge simple fixed fees based on trade volumes.
            </p>
          </ScrollReveal>

          <div className="grid grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "28px" }}>
            {tiers.map((tier, idx) => (
              <ScrollReveal key={idx} variant="scale-up" delay={idx * 150}>
                <SpotlightCard 
                  className="card" 
                  style={{ 
                    padding: "40px 32px",
                    height: "100%",
                    border: tier.popularity ? "1px solid rgba(245, 158, 11, 0.35)" : "1px solid var(--border-glass)",
                    boxShadow: tier.popularity ? "var(--shadow-glow-gold)" : "var(--shadow-sm)"
                  }}
                >
                  <div style={{ width: "100%" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px", width: "100%" }}>
                      <span style={{ 
                        fontSize: "0.8rem", 
                        textTransform: "uppercase", 
                        letterSpacing: "0.1em", 
                        color: "var(--text-muted)", 
                        fontWeight: "700" 
                      }}>
                        {tier.name}
                      </span>
                      {tier.popularity && (
                        <span style={{ 
                          fontSize: "0.7rem", 
                          textTransform: "uppercase", 
                          letterSpacing: "0.08em",
                          fontWeight: "bold",
                          color: "var(--color-primary)",
                          background: "rgba(245, 158, 11, 0.08)",
                          padding: "4px 12px",
                          borderRadius: "12px",
                          border: "1px solid rgba(245, 158, 11, 0.2)"
                        }}>
                          {tier.popularity}
                        </span>
                      )}
                    </div>
                    
                    <h3 style={{ fontSize: "1.8rem", fontWeight: "800", margin: "8px 0 20px", color: "var(--text-primary)" }}>
                      {tier.range}
                    </h3>
                    
                    <div style={{ margin: "24px 0", borderBottom: "1px solid var(--border-glass)", paddingBottom: "24px" }}>
                      <div style={{ fontSize: "3.2rem", fontWeight: "950", color: "var(--color-primary)", lineHeight: "1" }}>
                        {tier.fee}
                      </div>
                      <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginTop: "8px", fontWeight: "600" }}>
                        Fixed commission rate
                      </div>
                    </div>

                    {/* Features list */}
                    <ul style={{ listStyle: "none", padding: 0, margin: "24px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
                      {tier.features.map((feat, fidx) => (
                        <li key={fidx} style={{ display: "flex", gap: "10px", fontSize: "0.88rem", color: "var(--text-primary)", alignItems: "center" }}>
                          <span style={{ color: "var(--color-secondary)", fontWeight: "bold" }}>✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact" className="btn btn-primary" style={{ width: "100%", padding: "14px 20px", marginTop: "20px" }}>
                    Book {tier.name.split(" ")[0]}
                  </Link>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal variant="fade-up" delay={200}>
            <div className="card" style={{ marginTop: "48px", background: "rgba(16, 185, 129, 0.02)", border: "1px dashed rgba(16, 185, 129, 0.15)", padding: "40px", textAlign: "center" }}>
              <h4 style={{ color: "var(--color-secondary)", marginBottom: "12px", fontSize: "1.3rem", fontWeight: "800" }}>
                Large Scale OTC & Custom Private Settlement
              </h4>
              <p style={{ color: "var(--text-muted)", maxWidth: "720px", margin: "0 auto 20px", fontSize: "0.98rem", lineHeight: "1.7" }}>
                Are you looking to buy or sell volumes exceeding $9,700 CAD? We provide custom private rate settlements, personalized compliance desks, and bank wire coordination.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
                <a href="tel:+17785122676" className="btn btn-secondary" style={{ padding: "10px 24px" }}>
                  Call (778) 512 2676
                </a>
                <Link href="/contact" className="btn btn-primary" style={{ padding: "10px 24px" }}>
                  Contact OTC Desk
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
