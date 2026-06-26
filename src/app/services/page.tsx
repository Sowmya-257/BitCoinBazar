import Link from "next/link";

export default function Services() {
  const serviceList = [
    {
      title: "Crypto Exchange",
      description: "Book an appointment to visit our secure desk. You can buy or sell Bitcoin and most other major cryptocurrencies instantly using Cash, Interac e-Transfer, or Bank Wire Transfer.",
      icon: "01"
    },
    {
      title: "Bitcoin Investment Advice",
      description: "Interested in investing in Bitcoin but not sure where to start? We guide new investors through securing wallets, setting up keys, and managing assets safely.",
      icon: "02"
    },
    {
      title: "Investment in Mining",
      description: "Considering mining? We offer structured consultations and physical solutions for people looking to deploy secure ASIC hardware or configure remote mining systems.",
      icon: "03"
    },
    {
      title: "Future Trades & Orders",
      description: "Looking to buy or sell at a specific future price? Leave your order open with our OTC desk, and we will execute it automatically when the market triggers your target value.",
      icon: "04"
    }
  ];

  return (
    <div>
      {/* Services Grid */}
      <section className="section" style={{ padding: "160px 0 80px" }}>
        <div className="container">
          
          <div className="section-header" style={{ marginBottom: "50px" }}>
            <span className="tag">WHAT WE OFFER</span>
            <h2>Our <span>Services</span></h2>
          </div>

          <div className="grid grid-2" style={{ gap: "32px" }}>
            {serviceList.map((service, idx) => (
              <div key={idx} className="card" style={{ display: "flex", gap: "24px", alignItems: "flex-start", padding: "40px" }}>
                <div style={{
                  width: "56px",
                  height: "56px",
                  minWidth: "56px",
                  borderRadius: "12px",
                  background: "rgba(245, 158, 11, 0.08)",
                  border: "1px solid rgba(245, 158, 11, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.8rem",
                  color: "var(--color-primary)"
                }}>
                  {service.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: "800", marginBottom: "12px", color: "var(--text-primary)" }}>
                    {service.title}
                  </h3>
                  <p style={{ fontSize: "0.95rem", lineHeight: "1.7", color: "var(--text-muted)" }}>
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section flex-center" style={{ 
        background: "var(--bg-secondary)", 
        borderTop: "1px solid var(--border-glass)", 
        borderBottom: "1px solid var(--border-glass)",
        textAlign: "center"
      }}>
        <div className="container" style={{ maxWidth: "700px" }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: "800", marginBottom: "20px" }}>
            Ready to secure your trade?
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "32px", fontSize: "1.05rem" }}>
            Walk into our Port Coquitlam location and trade safely. We ensure smooth settlements and absolute privacy.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
