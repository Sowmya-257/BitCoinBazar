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
      {/* Main Navigation */}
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
