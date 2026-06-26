import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* How It Works Column */}
          <div className="footer-brand">
            <h4 className="footer-title">How it works</h4>
            <p style={{ fontSize: "0.95rem", lineHeight: "1.7", color: "var(--text-muted)" }}>
              Bitcoin Bazaar is a place for everyone who wants to simply buy and sell Bitcoins and other cryptocurrencies. 
              Our mission is to reduce the high fee that is associated with buying and selling cryptocurrencies, create transparency, 
              and enable customers to trade with peace of mind, knowing they are getting the best deal in the market. 
              Make an appointment, walk into our location, and start buying and selling crypto.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="footer-title">Our Company</h4>
            <ul className="footer-links">
              <li><Link href="/" className="footer-link">Home</Link></li>
              <li><Link href="/about" className="footer-link">About Us</Link></li>
              <li><Link href="/services" className="footer-link">Services</Link></li>
              <li><Link href="/pricing" className="footer-link">Fees</Link></li>
              <li><Link href="/faq" className="footer-link">FAQ</Link></li>
              <li><Link href="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div>
            <h4 className="footer-title">Contact Us</h4>
            <div className="footer-info">
              <div>2550 Shaughnessy St</div>
              <div>Port Coquitlam, BC (Unit 206)</div>
              <div style={{ marginTop: "10px" }}>
                <strong>Phone:</strong> (778) 512 2676
              </div>
              <div>
                <strong>Hours:</strong> Mon-Sat: By Appointment Only
              </div>
              
              {/* Social Icons (SVGs) */}
              <div className="social-footer" style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
                <a 
                  href="https://api.whatsapp.com/send?phone=7785122676" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  style={socialIconStyles}
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 448 512">
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom copyright area */}
        <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-glass)", paddingTop: "30px", marginTop: "40px" }}>
          <div>
            Copyright © 2026 Bitcoin Bazaar All Rights Reserved
          </div>
          <div>
            <Link href="/about#risk-warning" className="footer-link" style={{ color: "var(--color-danger)" }}>
              AML Policy & Risk Warning
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

const socialIconStyles: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-glass)",
  color: "var(--text-primary)",
  transition: "var(--transition-fast)",
  cursor: "pointer",
};
