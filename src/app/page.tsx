"use client";

import { useState } from "react";
import Link from "next/link";
import WalkInDeskCard from "@/components/WalkInDeskCard";
import ScrollReveal from "@/components/ScrollReveal";
import SpotlightCard from "@/components/SpotlightCard";
import AnimatedCounter from "@/components/AnimatedCounter";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"mission" | "advantages" | "promise">("mission");

  const coreFeatures = [
    {
      title: "Get Bitcoin Wallet",
      description: "If you don't already have a wallet and this is your first time dealing with crypto, we configure and secure one for you.",
      iconPath: "/images/icons/orange/download-bitcoin.png",
      alt: "download bitcoin"
    },
    {
      title: "Buy or Sell Instantly",
      description: "Walk in to our Port Coquitlam location and trade Bitcoin and other cryptocurrencies with immediate cash or transfer settlement.",
      iconPath: "/images/icons/orange/add-bitcoins.png",
      alt: "add bitcoins"
    },
    {
      title: "Dedicated Support desk",
      description: "New to crypto? Our agents guide you step-by-step through private trade setup, answering all your security questions.",
      iconPath: "/images/icons/orange/buy-sell-bitcoins.png",
      alt: "buy and sell bitcoins"
    }
  ];

  const secondaryFeatures = [
    {
      title: "First Time Buyers",
      description: "Our desk helps configure your cold storage wallets and sets up secure cryptographic keys.",
      iconPath: "/images/icons/orange/strong-security.png"
    },
    {
      title: "Area of Service",
      description: "Serving Port Coquitlam, Coquitlam, Burnaby, Surrey, Vancouver, and the entire Lower Mainland.",
      iconPath: "/images/icons/orange/world-coverage.png"
    },
    {
      title: "Flexible Settlements",
      description: "Settlements available in Cash, Interac e-Transfer, Bank Wire, and major stablecoins.",
      iconPath: "/images/icons/orange/payment-options.png"
    },
    {
      title: "Private Consultations",
      description: "Book an appointment for dedicated private desk settlements with zero queues.",
      iconPath: "/images/icons/orange/mobile-app.png"
    },
    {
      title: "Zero Hidden Rates",
      description: "The price you agree is the exact price you settle. Transparent fee slabs with no surprises.",
      iconPath: "/images/icons/orange/cost-efficiency.png"
    },
    {
      title: "High Liquidity Desk",
      description: "Deep liquidity order book enables immediate processing of large OTC volume trades.",
      iconPath: "/images/icons/orange/high-liquidity.png"
    }
  ];

  const tabContents = {
    mission: {
      title: "Our Core Mission",
      text: "Our mission is to eliminate excessive OTC fees, promote financial privacy, and establish a reliable, transparent physical trading counter where customers execute cryptocurrency trades with absolute peace of mind."
    },
    advantages: {
      title: "Our Advantages",
      text: "We charge fixed transparent commissions with zero markup. Unlike online brokers who hide margins in spread rates, we calculate commission from live global spot averages."
    },
    promise: {
      title: "Our Promise",
      text: "When you execute a trade with us, we promise immediate settlement, bulletproof AML compliance, and strict confidentiality of your digital asset portfolios."
    }
  };

  const timelineSteps = [
    {
      number: "01",
      title: "Book Secure Trade",
      subtitle: "RESERVE APPOINTMENT",
      description: "Submit a request or call our desk to lock in a transaction time slot. State your estimated volume and choose your preferred settlement option."
    },
    {
      number: "02",
      title: "Walk-in & Verify",
      subtitle: "SECURE PRIVATE DESK",
      description: "Visit our professional Port Coquitlam office. Our trade agents verify market prices in real-time, matching global spot rates with zero hidden spread."
    },
    {
      number: "03",
      title: "Instant Settlement",
      subtitle: "IMMEDIATE CASH & TRANSFER",
      description: "Receive your cash, Interac e-Transfer, bank wire, or crypto keys on the spot. Walk out with complete confirmation receipts."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        {/* Floating gradient glow blobs */}
        <div className="glow-blob glow-blob-orange" style={{ top: "-10%", right: "-10%", opacity: 0.18, width: "500px", height: "500px" }}></div>
        <div className="glow-blob glow-blob-green" style={{ bottom: "-10%", left: "-10%", opacity: 0.12, width: "400px", height: "400px" }}></div>

        <div className="container">
          <div className="hero-centered-container">
            <ScrollReveal variant="fade-up" className="hero-content" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <div className="hero-badge-wrapper">
                <span className="hero-badge">
                  <span className="badge-pulse"></span> PORT COQUITLAM TRADE DESK LIVE
                </span>
              </div>
              <h1 style={{ textAlign: "center" }}>
                <span>Secure</span> and Easy Way
                <br /> To Trade 
                <span className="hero-rotating-word-container">
                  <span className="hero-rotating-word">
                    <span className="word-btc">Bitcoin</span>
                    <span className="word-eth">Ethereum</span>
                    <span className="word-usdt">USDT</span>
                    <span className="word-ltc">Litecoin</span>
                  </span>
                </span>
              </h1>
              <p style={{ margin: "0 auto 40px", textAlign: "center" }}>
                Bitcoin Bazaar is British Columbia's premier physical cryptocurrency trade counter. 
                Skip online slippage, avoid security risks, and execute private trades in person with absolute confidence.
              </p>
              <div className="hero-cta" style={{ justifyContent: "center" }}>
                <Link href="/contact" className="btn btn-primary">
                  Book Appointment
                </Link>
                <Link href="/about" className="btn btn-secondary">
                  Learn More
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>



      {/* Trust Stats Section */}
      <section className="section" style={{ padding: "60px 0 20px" }}>
        <div className="container">
          <ScrollReveal variant="fade-up">
            <div className="stats-grid">
              <div className="stat-item">
                <AnimatedCounter value={10} prefix="$" suffix="M+" />
                <div className="stat-label">Transaction Volume</div>
              </div>
              <div className="stat-item">
                <AnimatedCounter value={5000} suffix="+" />
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-item">
                <AnimatedCounter value={5} suffix="/5 ★" />
                <div className="stat-label">Google Rating</div>
              </div>
              <div className="stat-item">
                <AnimatedCounter value={0} suffix="%" />
                <div className="stat-label">Hidden Surcharges</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How It Works - vertical timeline path */}
      <section className="section" style={{ borderTop: "1px solid var(--border-glass)", borderBottom: "1px solid var(--border-glass)" }}>
        <div className="container">
          <ScrollReveal variant="fade-up" className="section-header">
            <span className="tag">Process flow</span>
            <h2>How It Works</h2>
            <p style={{ marginTop: "16px" }}>
              Our trade counter process is designed for maximum speed, transparency, and safety.
            </p>
          </ScrollReveal>

          <div className="trendy-card-stack">
            {timelineSteps.map((step, idx) => (
              <ScrollReveal key={idx} variant="slide-left" delay={idx * 150}>
                <div className="trendy-card">
                  <div className="trendy-card-number">{step.number}</div>
                  <div className="trendy-card-icon" style={{ color: "var(--color-primary)" }}>
                    {step.number === "01" && "✍"}
                    {step.number === "02" && "🤝"}
                    {step.number === "03" && "💰"}
                  </div>
                  <div className="trendy-card-content">
                    <span className="trendy-card-label">{step.subtitle}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="section" style={{ background: "var(--bg-secondary)" }}>
        <div className="container">
          <ScrollReveal variant="fade-up" className="section-header">
            <span className="tag">Quick Start</span>
            <h2>Get Started Today</h2>
          </ScrollReveal>
          <div className="features-grid">
            {coreFeatures.map((feat, idx) => (
              <ScrollReveal key={idx} variant="fade-up" delay={idx * 150}>
                <SpotlightCard className="feature-card">
                  <div className="icon flex-center">
                    <img src={feat.iconPath} alt={feat.alt} width="32" height="32" />
                  </div>
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Us (Tabs & Image Recreate) Section */}
      <section className="section about-section-wrapper" style={{ overflow: "hidden" }}>
        {/* Floating gradient glow blobs */}
        <div className="glow-blob glow-blob-orange"></div>
        <div className="glow-blob glow-blob-green"></div>

        <div className="container">
          <ScrollReveal variant="fade-up">
            {/* Centered header above the photo and content section */}
            <div className="section-header" style={{ marginBottom: "32px", textAlign: "center" }}>
              <span className="tag">WHO WE ARE</span>
            </div>

            <div className="about-grid-container" style={{ alignItems: "stretch" }}>
              {/* Left side: Premium Image Wrapper */}
              <div className="about-image-wrapper">
                <img src="/images/about-us.png" alt="About Us" />
                <div className="about-image-badge">
                  <span className="pulse-dot"></span>
                  <div>
                    <span className="badge-title">FINTRAC Regulated</span>
                    <span className="badge-subtitle">100% Compliant OTC</span>
                  </div>
                </div>
              </div>

              {/* Right side content */}
              <div className="about-content-wrapper">
                <h2 className="trendy-left-heading" style={{ marginTop: 0, marginBottom: "16px" }}>
                  Bitcoin Bazaar
                </h2>
                <p style={{ fontSize: "1rem", lineHeight: "1.6", marginBottom: "16px" }}>
                  We are a team of certified OTC market dealers serving BC's cryptocurrency community. 
                  By operating physical swap locations, we bridge the gap between bank currencies and digital assets, ensuring transactions remain local and compliant.
                </p>

                {/* Segmented Tabs Area */}
                <div className="tabs-container" style={{ marginBottom: 0 }}>
                  <div className="segmented-tabs">
                    <button 
                      type="button" 
                      className={`tab-btn ${activeTab === "mission" ? "active" : ""}`}
                      onClick={() => setActiveTab("mission")}
                    >
                      Our Mission
                    </button>
                    <button 
                      type="button" 
                      className={`tab-btn ${activeTab === "advantages" ? "active" : ""}`}
                      onClick={() => setActiveTab("advantages")}
                    >
                      Our Advantages
                    </button>
                    <button 
                      type="button" 
                      className={`tab-btn ${activeTab === "promise" ? "active" : ""}`}
                      onClick={() => setActiveTab("promise")}
                    >
                      Our Promise
                    </button>
                  </div>

                  <div className="tab-content-card">
                    <h4 style={{ fontSize: "1.05rem", color: "var(--color-primary)", marginBottom: "6px", fontWeight: "700" }}>
                      {tabContents[activeTab].title}
                    </h4>
                    <p style={{ fontSize: "0.9rem", lineHeight: "1.6", margin: 0 }}>{tabContents[activeTab].text}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pills row for quick trust facts centered below the grid */}
            <div className="trendy-pills-container" style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "36px", marginBottom: 0 }}>
              <div className="trendy-pill">
                <span className="dot"></span> SECURE TRANSACTIONS
              </div>
              <div className="trendy-pill">
                <span className="dot"></span> TRUSTED RATES
              </div>
              <div className="trendy-pill">
                <span className="dot"></span> NO HIDDEN CHARGES
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Grid of 6 features */}
      <section className="section" style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-glass)", borderBottom: "1px solid var(--border-glass)" }}>
        <div className="container">
          <ScrollReveal variant="fade-up" className="section-header">
            <span className="tag">Why Choose Us</span>
            <h2>Our Core Advantages</h2>
          </ScrollReveal>
          <div className="features-grid">
            {secondaryFeatures.map((feat, idx) => (
              <ScrollReveal key={idx} variant="scale-up" delay={idx * 100}>
                <SpotlightCard className="feature-card">
                  <div className="icon flex-center" style={{ width: "48px", height: "48px", borderRadius: "10px", marginBottom: "20px" }}>
                    <img src={feat.iconPath} alt={feat.title} width="24" height="24" />
                  </div>
                  <h3 style={{ fontSize: "1.2rem", marginBottom: "10px" }}>{feat.title}</h3>
                  <p style={{ fontSize: "0.9rem" }}>{feat.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section flex-center" style={{ 
        backgroundImage: "linear-gradient(rgba(2, 4, 10, 0.95), rgba(2, 4, 10, 0.95)), url('/images/background-glow.jpg')", 
        backgroundSize: "cover",
        textAlign: "center",
        padding: "100px 0"
      }}>
        <ScrollReveal variant="scale-up" className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "3rem", fontWeight: "900", marginBottom: "20px", background: "linear-gradient(135deg, var(--text-primary), var(--color-primary))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Get Started Today With Cryptos
          </h2>
          <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", marginBottom: "40px" }}>
            Book an appointment, walk in to our Port Coquitlam location, and start trading cryptocurrency securely!
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact Now
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
