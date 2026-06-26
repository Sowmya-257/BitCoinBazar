"use client";

import { useState } from "react";
import Link from "next/link";
import Calculator from "@/components/Calculator";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"mission" | "advantages" | "promise">("mission");

  const coreFeatures = [
    {
      title: "Get Bitcoin Wallet",
      description: "If you don't already have a wallet and this is your first time dealing with crypto, we are here to help.",
      iconPath: "/images/icons/orange/download-bitcoin.png",
      alt: "download bitcoin"
    },
    {
      title: "Buy or Sell Cryptocurrency",
      description: "Make an Appointment and Walk in to our location and simply buy or sell Bitcoin and other Cryptocurrencies in person.",
      iconPath: "/images/icons/orange/add-bitcoins.png",
      alt: "add bitcoins"
    },
    {
      title: "We Are Here to Help",
      description: "If you are new to cryptocurrency and have questions before you make a trade, don't hesitate to ask.",
      iconPath: "/images/icons/orange/buy-sell-bitcoins.png",
      alt: "buy and sell bitcoins"
    }
  ];

  const secondaryFeatures = [
    {
      title: "First Time Buyers",
      description: "Our staff is happy to answer your questions if this is the first time you are purchasing crypto.",
      iconPath: "/images/icons/orange/strong-security.png"
    },
    {
      title: "Area of Service",
      description: "All BC including Lower Mainland, Vancouver, Port Coquitlam, Burnaby, Surrey, New Westminster.",
      iconPath: "/images/icons/orange/world-coverage.png"
    },
    {
      title: "Payment Options",
      description: "Cash, Email Transfer, Wire Transfer, Cryptocurrency.",
      iconPath: "/images/icons/orange/payment-options.png"
    },
    {
      title: "Wallet Setup",
      description: "We can help you configure and secure your first cryptocurrency wallet.",
      iconPath: "/images/icons/orange/mobile-app.png"
    },
    {
      title: "Affordable Rates",
      description: "We offer the best market value and reasonable fees with zero hidden charges.",
      iconPath: "/images/icons/orange/cost-efficiency.png"
    },
    {
      title: "High Liquidity",
      description: "Fast access to high liquidity order books for top cryptocurrency pairs.",
      iconPath: "/images/icons/orange/high-liquidity.png"
    }
  ];

  const tabContents = {
    mission: {
      title: "Our Core Mission",
      text: "Our mission is to reduce the high fees associated with buying and selling cryptocurrencies, create transparency, and enable customers to trade with peace of mind, knowing they are getting the best deal in the market."
    },
    advantages: {
      title: "Our Advantages",
      text: "We are transparent, and there are no hidden charges. We get you the best market value and we charge a competitive commission on each trade. Every business has costs, but our rates remain highly competitive."
    },
    promise: {
      title: "Our Promise",
      text: "When we make a trade for you, our goal is to get you the best market value available. We also promise to get you the best rate on fees so you don't lose money on high fees. This is why we are here, to save you on fees."
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1>
                <span>Secure</span> and <span>Easy Way</span>
                <br /> To Trade Bitcoin
              </h1>
              <p>
                Bitcoin Bazaar is Port Coquitlam's premier cryptocurrency exchange desk. 
                Walk in and trade Bitcoin and other digital assets in person with absolute peace of mind.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-primary">
                  Book Appointment
                </Link>
                <Link href="/about" className="btn btn-secondary">
                  Learn More
                </Link>
              </div>
            </div>
            <div>
              <Calculator />
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="section" style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-glass)" }}>
        <div className="container">
          <div className="features-grid">
            {coreFeatures.map((feat, idx) => (
              <div key={idx} className="card feature-card">
                <div className="icon flex-center">
                  <img src={feat.iconPath} alt={feat.alt} width="32" height="32" />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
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
          <div className="hero-grid" style={{ alignItems: "center", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
            {/* Left side: Premium Image Wrapper */}
            <div className="about-image-wrapper">
              <img src="/images/about-us.png" alt="About Us" />
            </div>

            {/* Right side content */}
            <div>
              <span className="section-header" style={{ textAlign: "left", margin: 0 }}>
                <span className="tag">WHO WE ARE</span>
              </span>
              <h2 className="trendy-left-heading" style={{ marginTop: "12px", marginBottom: "20px" }}>
                Bitcoin Bazaar
              </h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.7", marginBottom: "24px" }}>
                A place for everyone who wants to simply buy and sell Bitcoins and other cryptocurrencies. 
                Deposit or request funds using Cash, Email Transfer, or Wire Transfer. 
                Instant buy/sell of Bitcoins at fair prices is guaranteed.
              </p>

              {/* Segmented Tabs Area */}
              <div className="tabs-container">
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
                  <h4 style={{ fontSize: "1.1rem", color: "var(--color-primary)", marginBottom: "8px", fontWeight: "700" }}>
                    {tabContents[activeTab].title}
                  </h4>
                  <p>{tabContents[activeTab].text}</p>
                </div>
              </div>

              {/* Pills row for quick trust facts */}
              <div className="trendy-pills-container" style={{ marginBottom: "24px" }}>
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


            </div>
          </div>
        </div>
      </section>

      {/* Grid of 6 features */}
      <section className="section" style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-glass)", borderBottom: "1px solid var(--border-glass)" }}>
        <div className="container">
          <div className="section-header">
            <span className="tag">Why Choose Us</span>
            <h2>Our Core Advantages</h2>
          </div>
          <div className="features-grid">
            {secondaryFeatures.map((feat, idx) => (
              <div key={idx} className="card feature-card">
                <div className="icon flex-center" style={{ width: "48px", height: "48px", borderRadius: "10px", marginBottom: "20px" }}>
                  <img src={feat.iconPath} alt={feat.title} width="24" height="24" />
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "10px" }}>{feat.title}</h3>
                <p style={{ fontSize: "0.9rem" }}>{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section flex-center" style={{ 
        backgroundImage: "linear-gradient(rgba(5, 8, 17, 0.9), rgba(5, 8, 17, 0.9)), url('/images/background-glow.jpg')", 
        backgroundSize: "cover",
        textAlign: "center",
        padding: "100px 0"
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "3rem", fontWeight: "900", marginBottom: "20px", background: "linear-gradient(135deg, var(--text-primary), var(--color-primary))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Get Started Today With Cryptos
          </h2>
          <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", marginBottom: "40px" }}>
            Book an appointment, walk in to our Port Coquitlam location, and start trading cryptocurrency securely!
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact Now
          </Link>
        </div>
      </section>
    </div>
  );
}
