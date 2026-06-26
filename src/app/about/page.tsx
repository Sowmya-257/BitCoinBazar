"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  return (
    <div>
      {/* Main Content */}
      <section className="section" style={{ position: "relative", padding: "120px 0 80px" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          
          <ScrollReveal variant="fade-up" className="section-header" style={{ marginBottom: "40px" }}>
            <h2>About <span>Us</span></h2>
          </ScrollReveal>

          <ScrollReveal variant="scale-up" delay={150}>
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: "40px", padding: "48px" }}>
              
              {/* Overview */}
              <div>
                <h3 style={{ fontSize: "1.8rem", marginBottom: "16px", color: "var(--color-primary)" }}>
                  Bitcoin Bazaar
                </h3>
                <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--text-primary)" }}>
                  A place for everyone who wants to simply buy and sell Bitcoin or other cryptocurrencies in person. 
                  Our goal is to make it easy and safe to trade Bitcoin. We get you the best market value and charge a fair fee. 
                  Just book an appointment, walk into our location, and start trading in person.
                </p>
              </div>

              {/* Risk Warning Block */}
              <ScrollReveal variant="fade-up" delay={300}>
                <div 
                  id="risk-warning"
                  style={{ 
                    borderLeft: "4px solid var(--color-danger)", 
                    background: "rgba(239, 68, 68, 0.05)", 
                    padding: "24px", 
                    borderRadius: "0 var(--border-radius-sm) var(--border-radius-sm) 0",
                    borderTop: "1px solid rgba(239, 68, 68, 0.1)",
                    borderRight: "1px solid rgba(239, 68, 68, 0.1)",
                    borderBottom: "1px solid rgba(239, 68, 68, 0.1)",
                  }}
                >
                  <h4 style={{ color: "var(--color-danger)", display: "flex", alignItems: "center", gap: "10px", textTransform: "uppercase", fontSize: "1rem", letterSpacing: "0.1em", marginBottom: "12px" }}>
                    Risk Warning & AML Policy
                  </h4>
                  <p style={{ fontSize: "0.95rem", lineHeight: "1.7", color: "var(--text-muted)" }}>
                    Cryptocurrency trading involves substantial risk. Bitcoin is not legal tender and is not backed by any government. 
                    Accounts and value balances are not subject to any government-backed deposit insurance or any other government protections.
                    We strictly adhere to Anti-Money Laundering (AML) policies to ensure safe, legal, and secure transactions.
                  </p>
                </div>
              </ScrollReveal>

              <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
                <Link href="/services" className="btn btn-primary">
                  Our Services
                </Link>
                <Link href="/contact" className="btn btn-secondary">
                  Get In Touch
                </Link>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

