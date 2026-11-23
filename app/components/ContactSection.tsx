"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { COMPANY_CONFIG } from "../data/companyData";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Lathe Machine Work (Kharad Work)",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields (Name and Phone Number).");
      return;
    }

    setStatus("submitting");

    // Simulate reliable enquiry dispatch
    setTimeout(() => {
      setStatus("success");
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "Lathe Machine Work (Kharad Work)",
        message: "",
      });
    }, 600);
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `MS Engineering Works, ${COMPANY_CONFIG.address.fullAddress}`
  )}`;

  const whatsappDirectUrl = `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    formData.name
      ? `Hello MS Engineering Works, my name is ${formData.name}. I am inquiring about ${formData.service}. ${formData.message ? `Details: ${formData.message}` : ""}`
      : COMPANY_CONFIG.whatsappMessage
  )}`;

  return (
    <section
      id="contact"
      aria-label="Contact MS Engineering Works"
      style={{
        backgroundColor: "#f4f8fc",
        padding: "4.5rem clamp(2rem, 6vw, 5rem)",
        borderTop: "1px solid #cbdceb",
        borderBottom: "1px solid #cbdceb",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", width: "100%" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 3.5rem auto" }}>
          <h2
            style={{
              color: "#0b1f36",
              fontSize: "clamp(1.85rem, 3.6vw, 2.6rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              margin: "0 0 1rem 0",
            }}
          >
            Contact <span style={{ color: "#1e7fd4" }}>Us</span>
          </h2>

          <p
            style={{
              color: "#475569",
              fontSize: "1rem",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Have a custom requirement, mechanical drawing, or need machine spare parts?
            Call us directly, visit our workshop, or submit your details in the form below.
          </p>
        </div>

        {/* Two Column Layout: Left Details + Right Form */}
        <div className="contact-section-grid">
          {/* ================= LEFT COLUMN: CONTACT DETAILS & ADDRESS ================= */}
          <div
            style={{
              backgroundColor: "#0b1f36",
              color: "#e2e8f0",
              borderRadius: 12,
              padding: "2.5rem 2rem",
              boxShadow: "0 14px 35px rgba(11, 31, 54, 0.25)",
              border: "1px solid #1e456d",
              display: "flex",
              flexDirection: "column",
              gap: "1.75rem",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#f28c28",
                  display: "block",
                  marginBottom: "0.35rem",
                }}
              >
                Manufacturing Plant &amp; Office
              </span>
              <h3
                style={{
                  color: "#ffffff",
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                {COMPANY_CONFIG.name}
              </h3>
              <p style={{ color: "#94a3b8", fontSize: "0.875rem", marginTop: "0.35rem", margin: 0 }}>
                {COMPANY_CONFIG.tagline}
              </p>
            </div>

            <div style={{ height: 1, backgroundColor: "#1e456d" }} />

            {/* Contact Numbers (BOTH NUMBERS) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#38a8f5" }}>
                Direct Contact Numbers:
              </div>

              {/* Primary Phone */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 8,
                    backgroundColor: "#164673",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#38a8f5",
                    flexShrink: 0,
                    border: "1px solid #1e7fd4",
                  }}
                >
                  <Phone style={{ width: 20, height: 20 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" }}>
                    Primary Contact (Call / Inquiries)
                  </div>
                  <a
                    href={`tel:${COMPANY_CONFIG.phoneRaw}`}
                    style={{
                      display: "inline-block",
                      fontSize: "1.15rem",
                      fontWeight: 800,
                      color: "#ffffff",
                      textDecoration: "none",
                      marginTop: "0.2rem",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#38a8f5")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
                  >
                    {COMPANY_CONFIG.phoneDisplay}
                  </a>
                  <div style={{ fontSize: "0.75rem", color: "#64748b" }}>
                    Lathe Machining &amp; OEM Machine Sales
                  </div>
                </div>
              </div>

              {/* Secondary Phone */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 8,
                    backgroundColor: "#164673",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#38a8f5",
                    flexShrink: 0,
                    border: "1px solid #1e7fd4",
                  }}
                >
                  <Phone style={{ width: 20, height: 20 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" }}>
                    Secondary Contact (Alternative No.)
                  </div>
                  <a
                    href={`tel:${COMPANY_CONFIG.secondaryPhoneRaw}`}
                    style={{
                      display: "inline-block",
                      fontSize: "1.15rem",
                      fontWeight: 800,
                      color: "#ffffff",
                      textDecoration: "none",
                      marginTop: "0.2rem",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#38a8f5")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
                  >
                    {COMPANY_CONFIG.secondaryPhone}
                  </a>
                  <div style={{ fontSize: "0.75rem", color: "#64748b" }}>
                    Workshop In-Charge &amp; Spare Parts Support
                  </div>
                </div>
              </div>
            </div>

            <div style={{ height: 1, backgroundColor: "#1e456d" }} />

            {/* Address */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 8,
                  backgroundColor: "#164673",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#f28c28",
                  flexShrink: 0,
                  border: "1px solid #1e7fd4",
                }}
              >
                <MapPin style={{ width: 20, height: 20 }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" }}>
                  Factory &amp; Workshop Address
                </div>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "#f1f5f9",
                    lineHeight: 1.55,
                    marginTop: "0.25rem",
                    marginBottom: "0.6rem",
                  }}
                >
                  {COMPANY_CONFIG.address.fullAddress}
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.82rem",
                    color: "#38a8f5",
                    fontWeight: 600,
                    textDecoration: "none",
                    borderBottom: "1px dashed #38a8f5",
                    paddingBottom: "1px",
                  }}
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink style={{ width: 13, height: 13 }} />
                </a>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: INTERACTIVE ENQUIRY FORM ================= */}
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 12,
              padding: "2.5rem 2rem",
              boxShadow: "0 14px 35px rgba(16, 59, 100, 0.08)",
              border: "1px solid #cbdceb",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: "1.25rem", marginBottom: "1.75rem" }}>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#1e7fd4",
                  display: "block",
                  marginBottom: "0.25rem",
                }}
              >
                Instant Quotation &amp; Query Form
              </span>
              <h3
                style={{
                  color: "#0b1f36",
                  fontSize: "1.65rem",
                  fontWeight: 900,
                  margin: 0,
                  letterSpacing: "-0.015em",
                }}
              >
                Send Us a Message
              </h3>
              <p style={{ color: "#64748b", fontSize: "0.875rem", marginTop: "0.35rem", margin: 0 }}>
                Our technical engineering team will get back to you promptly.
              </p>
            </div>

            {/* Feedback Notifications */}
            {status === "success" && (
              <div
                style={{
                  marginBottom: "1.5rem",
                  padding: "1rem 1.25rem",
                  backgroundColor: "#ecfdf5",
                  border: "1px solid #6ee7b7",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                }}
              >
                <CheckCircle2 style={{ width: 22, height: 22, color: "#059669", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <h4 style={{ margin: 0, fontSize: "0.92rem", fontWeight: 700, color: "#065f46" }}>
                    Thank You! Your enquiry has been received successfully.
                  </h4>
                  <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.82rem", color: "#047857", lineHeight: 1.45 }}>
                    Our engineering experts will review your details and reach out to you shortly. For immediate assistance, feel free to connect directly via WhatsApp.
                  </p>
                </div>
              </div>
            )}

            {status === "error" && (
              <div
                style={{
                  marginBottom: "1.5rem",
                  padding: "1rem 1.25rem",
                  backgroundColor: "#fef2f2",
                  border: "1px solid #fca5a5",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <AlertCircle style={{ width: 20, height: 20, color: "#dc2626", flexShrink: 0 }} />
                <p style={{ margin: 0, fontSize: "0.85rem", fontWeight: 600, color: "#991b1b" }}>
                  {errorMessage}
                </p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {/* Row 1: Name and Phone */}
              <div className="contact-form-row">
                {/* Full Name */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label
                    htmlFor="contact-name"
                    style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.04em" }}
                  >
                    Your Full Name / Company <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma / Apex Engineering"
                    style={{
                      width: "100%",
                      padding: "0.75rem 0.9rem",
                      fontSize: "0.9rem",
                      borderRadius: 6,
                      border: "1.5px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      color: "#1e293b",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#1e7fd4")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                  />
                </div>

                {/* Phone Number */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label
                    htmlFor="contact-phone"
                    style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.04em" }}
                  >
                    Mobile / WhatsApp No. <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    style={{
                      width: "100%",
                      padding: "0.75rem 0.9rem",
                      fontSize: "0.9rem",
                      borderRadius: 6,
                      border: "1.5px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      color: "#1e293b",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#1e7fd4")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                  />
                </div>
              </div>

              {/* Row 2: Email and Service */}
              <div className="contact-form-row">
                {/* Email Address */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label
                    htmlFor="contact-email"
                    style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.04em" }}
                  >
                    Email Address <span style={{ color: "#94a3b8", fontWeight: 500 }}>(Optional)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. contact@domain.com"
                    style={{
                      width: "100%",
                      padding: "0.75rem 0.9rem",
                      fontSize: "0.9rem",
                      borderRadius: 6,
                      border: "1.5px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      color: "#1e293b",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#1e7fd4")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                  />
                </div>

                {/* Service Requirement */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label
                    htmlFor="contact-service"
                    style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.04em" }}
                  >
                    Requirement / Work Type <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.75rem 0.9rem",
                      fontSize: "0.9rem",
                      borderRadius: 6,
                      border: "1.5px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      color: "#1e293b",
                      outline: "none",
                      cursor: "pointer",
                    }}
                  >
                    <option value="Lathe Machine Work (Kharad Work)">Lathe Machine Work (Kharad Turning)</option>
                    <option value="Needle Loom Machine Manufacturing">Needle Loom Machine Manufacturing</option>
                    <option value="Needle Loom Spare Parts">Needle Loom Spare Parts</option>
                    <option value="Tool & Die Manufacturing">Tool &amp; Die Manufacturing</option>
                    <option value="Drilling & Boring Work">Drilling &amp; Boring Work</option>
                    <option value="Surface Grinding Work">Surface Grinding Work</option>
                    <option value="Welding & Fabrication">Welding &amp; Heavy Fabrication</option>
                    <option value="Machine Repair & Maintenance">Machine Repair &amp; Maintenance</option>
                    <option value="Custom Engineering Job Work">Custom Engineering Job Work</option>
                  </select>
                </div>
              </div>

              {/* Message / Job Details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label
                  htmlFor="contact-message"
                  style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.04em" }}
                >
                  Work Details, Dimensions or Specifications
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your job work, material specifications (e.g. EN8, Mild Steel, SS304), quantity, dimensions, or required tolerances..."
                  style={{
                    width: "100%",
                    padding: "0.75rem 0.9rem",
                    fontSize: "0.9rem",
                    borderRadius: 6,
                    border: "1.5px solid #cbd5e1",
                    backgroundColor: "#ffffff",
                    color: "#1e293b",
                    outline: "none",
                    resize: "vertical",
                    lineHeight: 1.5,
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#1e7fd4")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                />
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", paddingTop: "0.5rem" }}>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  style={{
                    flex: "1 1 200px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    backgroundColor: "#103b64",
                    color: "#ffffff",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    padding: "0.85rem 1.5rem",
                    borderRadius: 6,
                    border: "none",
                    cursor: status === "submitting" ? "not-allowed" : "pointer",
                    boxShadow: "0 4px 12px rgba(16, 59, 100, 0.25)",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (status !== "submitting") e.currentTarget.style.backgroundColor = "#164673";
                  }}
                  onMouseLeave={(e) => {
                    if (status !== "submitting") e.currentTarget.style.backgroundColor = "#103b64";
                  }}
                >
                  <Send style={{ width: 17, height: 17 }} />
                  <span>{status === "submitting" ? "Submitting..." : "Submit Enquiry"}</span>
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: "1 1 180px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    backgroundColor: "#25D366",
                    color: "#ffffff",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    padding: "0.85rem 1.25rem",
                    borderRadius: 6,
                    textDecoration: "none",
                    boxShadow: "0 4px 12px rgba(37, 211, 102, 0.25)",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#20ba5a")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#25D366")}
                >
                  <MessageSquare style={{ width: 17, height: 17 }} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div style={{ fontSize: "0.75rem", color: "#64748b", textAlign: "center", marginTop: "0.25rem" }}>
                🔒 Your privacy is strictly protected. Direct factory B2B engineering support.
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
