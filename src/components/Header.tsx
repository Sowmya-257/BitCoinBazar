"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Fees", href: "/pricing" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      {/* Top Header Bar */}
      <div className="header-top">
        <div className="container">
          <div className="header-top-info">
            <div className="header-top-left">
              <span className="header-top-item">
                <strong>Address:</strong> 2550 Shaughnessy St, Port Coquitlam, BC (Unit 206)
              </span>
              <span className="header-top-item">
                <strong>Phone:</strong> (778) 512 2676
              </span>
            </div>
            <div className="header-top-right">
              <span className="header-top-item">
                <strong>Mon-Fri:</strong> By Appointment Only
              </span>
              <span className="header-top-item">
                <strong>Sat:</strong> By Appointment Only
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container">
        <div className="nav-wrapper">
          {/* Logo */}
          <Link href="/" className="logo">
            Bitcoin <span>Bazaar</span>
          </Link>

          {/* Desktop Nav Menu */}
          <ul className="nav-menu">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link ${pathname === link.href ? "active" : ""}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Nav Toggle */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" style={drawerStyles}>
          <ul style={drawerListStyles}>
            {navLinks.map((link) => (
              <li key={link.href} style={{ margin: "20px 0" }}>
                <Link
                  href={link.href}
                  className={`nav-link ${pathname === link.href ? "active" : ""}`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "1.2rem", display: "block" }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

const drawerStyles: React.CSSProperties = {
  position: "fixed",
  top: "70px",
  left: 0,
  width: "100%",
  height: "calc(100vh - 70px)",
  backgroundColor: "rgba(5, 8, 17, 0.98)",
  zIndex: 999,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
  backdropFilter: "blur(10px)",
};

const drawerListStyles: React.CSSProperties = {
  listStyle: "none",
  textAlign: "center",
  padding: 0,
  margin: 0,
};
