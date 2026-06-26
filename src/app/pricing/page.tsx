import Link from "next/link";

export default function Pricing() {
  const tiers = [
    { range: "$50 - $500", fee: "5.5%", popularity: "" },
    { range: "$501 - $1,000", fee: "5.0%", popularity: "" },
    { range: "$1,001 - $3,000", fee: "4.5%", popularity: "Popular" },
    { range: "$3,001 - $9,700", fee: "4.0%", popularity: "Best Value" },
  ];

  return (
    <div>
      {/* Pricing Section */}
      <section className="section" style={{ padding: "160px 0 80px" }}>
        <div className="container">
          
          <div className="section-header" style={{ marginBottom: "50px" }}>
            <span className="tag">TRANSACTION FEES</span>
            <h2>Our <span>Prices</span></h2>
            <p style={{ marginTop: "16px", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
              Buy or Sell Bitcoin and other crypto using Cash, Interac e-Transfer, and Bank Wire. 
              Bitcoin Bazaar offers highly competitive tiers with no hidden charges.
            </p>
          </div>

          <div className="grid grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "28px" }}>
            {tiers.map((tier, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  textAlign: "center", 
                  padding: "40px 32px",
                  border: tier.popularity ? "1px solid rgba(245, 158, 11, 0.35)" : "1px solid var(--border-glass)",
                  boxShadow: tier.popularity ? "var(--shadow-glow-gold)" : "var(--shadow-sm)"
                }}
              >
                {tier.popularity && (
                  <span style={{ 
                    position: "absolute", 
                    top: "16px", 
                    right: "16px", 
                    fontSize: "0.75rem", 
                    textTransform: "uppercase", 
                    letterSpacing: "0.05em",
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
                
                <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "20px", color: "var(--text-primary)" }}>
                  {tier.range}
                </h3>
                
                <div style={{ margin: "30px 0" }}>
                  <div style={{ fontSize: "3rem", fontWeight: "900", color: "var(--color-primary)", lineHeight: "1" }}>
                    {tier.fee}
                  </div>
                  <div style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginTop: "10px" }}>
                    Commission Rate
                  </div>
                </div>

                <Link href="/contact" className="btn btn-primary" style={{ width: "100%", padding: "12px" }}>
                  Book Trade
                </Link>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: "48px", background: "rgba(16, 185, 129, 0.03)", border: "1px dashed rgba(16, 185, 129, 0.2)", padding: "32px", textAlign: "center" }}>
            <h4 style={{ color: "var(--color-secondary)", marginBottom: "10px", fontSize: "1.2rem" }}>
              Larger OTC Transactions
            </h4>
            <p style={{ color: "var(--text-muted)", maxWidth: "700px", margin: "0 auto", fontSize: "0.95rem" }}>
              Are you planning to buy or sell volumes exceeding $9,700 CAD? We offer custom OTC rates and private settlements. 
              Contact our trade desk directly at <strong>(778) 512 2676</strong> or email us for custom quotes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
