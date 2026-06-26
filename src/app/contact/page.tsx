"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import SpotlightCard from "@/components/SpotlightCard";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Buying Bitcoin",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | ""; message: string }>({
    type: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setStatus({ type: "error", message: "All fields are required." });
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus({ type: "success", message: "Your message/appointment request has been sent successfully!" });
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "Buying Bitcoin",
          message: "",
        });
      } else {
        setStatus({ type: "error", message: result.error || "An error occurred. Please try again later." });
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus({ type: "error", message: "Failed to connect to the server. Please check your connection." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Contact Grid */}
      <section className="section" style={{ padding: "120px 0 80px" }}>
        <div className="container">
          
          <ScrollReveal variant="fade-up" className="section-header" style={{ marginBottom: "50px" }}>
            <span className="tag">GET IN TOUCH</span>
            <h2>Secure Desk Booking</h2>
          </ScrollReveal>

          <div className="contact-grid">
            
            {/* Contact Details & Info */}
            <ScrollReveal variant="slide-left" style={{ display: "flex", flexDirection: "column", gap: "30px", height: "100%" }}>
              <div>
                <h3 style={{ fontSize: "1.8rem", fontWeight: "900", marginBottom: "16px", color: "var(--text-primary)" }}>
                  Visit Our Desk
                </h3>
                <p style={{ color: "var(--text-muted)", lineHeight: "1.8", fontSize: "0.98rem" }}>
                  We operate a private physical trade desk in Port Coquitlam, BC. To ensure maximum confidentiality, security, and zero waiting queues, all visits are scheduled **by appointment only**.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <div style={iconWrapperStyles}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.05rem", fontWeight: "700" }}>Address</h4>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                      206 - 2550 Shaughnessy St, Port Coquitlam, BC
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <div style={iconWrapperStyles}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.05rem", fontWeight: "700" }}>Phone Number</h4>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                      +1 (778) 512 2676
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <div style={iconWrapperStyles}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.05rem", fontWeight: "700" }}>Office Hours</h4>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                      Mon-Sat: By Appointment Only
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Embed */}
              <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid var(--border-glass)", flexGrow: 1, minHeight: "380px", boxShadow: "var(--shadow-md)" }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.7712816860503!2d-122.78164170000001!3d49.2617809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548678ac84ee6af9%3A0x3efb7f1fd0a0be6c!2s2550%20Shaughnessy%20St%2C%20Port%20Coquitlam%2C%20BC%20V3C%203G2!5e0!3m2!1sen!2sca!4v1683667438722!5m2!1sen!2sca" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: "grayscale(1) contrast(1.2) brightness(1.2)" }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bitcoin Bazaar Port Coquitlam Office Map"
                ></iframe>
              </div>
            </ScrollReveal>

            {/* Secure Appointment Booking Form */}
            <ScrollReveal variant="slide-right">
              <SpotlightCard className="calculator-card" style={{ width: "100%", maxWidth: "100%", padding: "40px" }}>
                <h3 style={{ fontSize: "1.6rem", fontWeight: "900", marginBottom: "28px", color: "var(--text-primary)" }}>
                  Book Appointment / Quote
                </h3>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-group font-body">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="name@domain.com"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="(XXX) XXX-XXXX"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject / Transaction Type</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-control"
                      style={{ backgroundColor: "var(--bg-secondary)", cursor: "pointer" }}
                    >
                      <option value="Buying Bitcoin">Buying Cryptocurrency</option>
                      <option value="Selling Bitcoin">Selling Cryptocurrency</option>
                      <option value="Mining Consult">Mining Consultations</option>
                      <option value="Other">Other Inquiry</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message & Preferred Time</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Describe your trade size/preferred appointment date & time..."
                      required
                    />
                  </div>

                  {status.message && (
                    <div style={{
                      padding: "12px 16px",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      border: "1px solid",
                      borderColor: status.type === "success" ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)",
                      background: status.type === "success" ? "rgba(16, 185, 129, 0.03)" : "rgba(239, 68, 68, 0.03)",
                      color: status.type === "success" ? "var(--color-secondary)" : "var(--color-danger)"
                    }}>
                      {status.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                    style={{ width: "100%", padding: "14px 20px" }}
                  >
                    {loading ? "Sending Request..." : "Submit Secure Request"}
                  </button>
                </form>
              </SpotlightCard>
            </ScrollReveal>

          </div>
        </div>
      </section>
    </div>
  );
}

const iconWrapperStyles: React.CSSProperties = {
  width: "48px",
  height: "48px",
  borderRadius: "50%",
  background: "rgba(255, 255, 255, 0.02)",
  border: "1px solid var(--border-glass)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1.2rem",
  color: "var(--color-primary)",
};
