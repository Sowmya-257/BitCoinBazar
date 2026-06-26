"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import SpotlightCard from "@/components/SpotlightCard";

export default function Services() {
  const serviceList = [
    {
      title: "Crypto Desk Trading",
      description: "Buy or sell BTC, ETH, LTC, and USDT immediately at our secure physical office counter. Settled with instant cash, bank wire, or secure wallet transfers.",
      actionText: "Schedule Trade Desk",
      actionHref: "/contact",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 3L21 7L17 11" />
          <path d="M3 14H21" />
          <path d="M7 21L3 17L7 13" />
          <path d="M21 10H3" />
        </svg>
      )
    },
    {
      title: "Self-Custody Advice",
      description: "Confused about securing cold wallets? Our trade coordinators guide new buyers through secure wallet generation, cryptographic seed backup, and hardware configurations.",
      actionText: "Configure Wallet",
      actionHref: "/contact",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <circle cx="12" cy="11" r="3" />
          <path d="M12 14v4" />
        </svg>
      )
    },
    {
      title: "ASIC Hardware Setup",
      description: "Looking to deploy physical ASIC rigs or config mining pool streams? We offer structured consulting on energy rates, mining configuration, and secure pool settlements.",
      actionText: "Schedule Consult",
      actionHref: "/contact",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
      )
    },
    {
      title: "OTC Limit Orders",
      description: "Set future target execution values. When global markets cross your locked price, our OTC trade desk handles automatic settlement and notifies you immediately.",
      actionText: "Open Limit Order",
      actionHref: "/contact",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
          <path d="M2 10l5 5 5-5" />
        </svg>
      )
    }
  ];

  return (
    <div>
      {/* Services Grid */}
      <section className="section" style={{ padding: "120px 0 80px" }}>
        <div className="container">
          
          <ScrollReveal variant="fade-up" className="section-header" style={{ marginBottom: "50px" }}>
            <span className="tag">WHAT WE OFFER</span>
            <h2>Premium Desk Services</h2>
          </ScrollReveal>

          <div className="services-grid-wrapper">
            {serviceList.map((service, idx) => (
              <ScrollReveal key={idx} variant="fade-up" delay={idx * 100}>
                <SpotlightCard className="service-card-premium" style={{ padding: "32px 24px" }}>
                  <div className="service-card-top">
                    <div className="service-icon-wrapper">
                      {service.icon}
                    </div>
                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-desc">{service.description}</p>
                  </div>
                  <div className="service-card-bottom">
                    <Link href={service.actionHref} className="service-action-btn">
                      {service.actionText}
                    </Link>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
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
        <ScrollReveal variant="scale-up" className="container" style={{ maxWidth: "700px" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "900", marginBottom: "20px", background: "linear-gradient(135deg, var(--text-primary), var(--color-primary))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Ready to secure your trade?
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "32px", fontSize: "1.05rem" }}>
            Schedule an appointment today. Walk into our private Port Coquitlam trade room and execute transactions with instant settlements.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Book Appointment
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
