import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import ContactSection from "../components/ContactSection";
import { COMPANY_CONFIG } from "../data/companyData";

export const metadata = {
  title: "Needle Loom Manufacturer & Machine Supplier | Modinagar, Ghaziabad, India",
  description:
    "MS Engineering Works is a trusted Needle Loom Machine Manufacturer and Needle Loom Supplier in Modinagar, Ghaziabad, India. We manufacture High Speed Needle Loom, Automatic Needle Loom Machine, Elastic Tape Making Machine, Webbing Loom Machine, and Ribbon Weaving Machine.",
  keywords: [
    "Needle Loom Manufacturer",
    "Needle Loom Machine Manufacturer",
    "Needle Loom Machine",
    "Needle Loom Supplier",
    "Needle Loom Machine India",
    "Narrow Fabric Loom Manufacturer",
    "Narrow Fabric Weaving Machine",
    "Tape Weaving Machine Manufacturer",
    "Elastic Tape Making Machine",
    "Webbing Loom Machine",
    "Ribbon Weaving Machine",
    "Narrow Fabric Machinery",
    "Industrial Needle Loom",
    "High Speed Needle Loom",
    "Automatic Needle Loom Machine",
    "Textile Weaving Machinery",
    "Needle Loom Manufacturer Modinagar",
    "Needle Loom Machine Ghaziabad",
    "Needle Loom Supplier India",
    "Elastic Tape Making Machine Modinagar",
    "Webbing Loom Machine Ghaziabad",
    "Narrow Fabric Machinery India",
  ],
  alternates: {
    canonical: "/needle-loom-machine-manufacturer",
  },
  openGraph: {
    title: `Needle Loom Machine Manufacturer | ${COMPANY_CONFIG.name} — Modinagar, Ghaziabad, India`,
    description:
      "Heavy-duty 2-Head, 4-Head, and 12-Head narrow fabric needle loom machines and genuine spare parts manufactured in Modinagar, Ghaziabad, Uttar Pradesh, India.",
    url: `${COMPANY_CONFIG.canonicalUrl}/needle-loom-machine-manufacturer`,
    siteName: COMPANY_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Needle Loom Machine Manufacturer | ${COMPANY_CONFIG.name}`,
    description:
      "High Speed Needle Loom, Elastic Tape Making Machine, Webbing Loom Machine & Narrow Fabric Machinery in Modinagar, Ghaziabad, India.",
  },
};

const needleLoomJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Needle Loom Machine Manufacturing & Spare Parts",
      provider: {
        "@type": "LocalBusiness",
        name: COMPANY_CONFIG.name,
        telephone: [COMPANY_CONFIG.phoneRaw, COMPANY_CONFIG.secondaryPhoneRaw],
        email: COMPANY_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY_CONFIG.address.street,
          addressLocality: "Modinagar",
          addressRegion: "Uttar Pradesh",
          postalCode: COMPANY_CONFIG.address.postalCode,
          addressCountry: "IN",
        },
      },
      areaServed: ["Modinagar", "Ghaziabad", "Uttar Pradesh", "India"],
      serviceType: [
        "Needle Loom Machine Manufacturing",
        "Narrow Fabric Needle Loom",
        "Needle Loom Spare Parts",
        "Needle Loom Repairing",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: COMPANY_CONFIG.canonicalUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Needle Loom Machine Manufacturer",
          item: `${COMPANY_CONFIG.canonicalUrl}/needle-loom-machine-manufacturer`,
        },
      ],
    },
  ],
};

export default function NeedleLoomPage() {
  const models = [
    {
      name: "2-Head High-Speed Needle Loom",
      price: "₹3.85 – 4.50 Lakh",
      specs: "Up to 160 mm tape width • 800–1200 RPM • Ideal for wide elastic & heavy luggage webbing.",
    },
    {
      name: "4-Head High-Speed Needle Loom",
      price: "₹4.85 Lakh",
      specs: "Up to 130 mm tape width • 1000–1300 RPM • Built for apparel elastics, ribbons & bandages.",
    },
    {
      name: "12-Head High-Speed Needle Loom",
      price: "₹6.85 – 7.50 Lakh",
      specs: "Up to 20 mm tape width • 1400+ RPM • Simultaneous 12-line mass production.",
    },
  ];

  const applications = [
    "Garment & Underwear Elastic Tapes",
    "Nylon & PP Luggage Webbing",
    "Satin Ribbons & Zipper Tapes",
    "Medical Bandages & Surgical Tapes",
    "Cargo Straps & Safety Belts",
    "Pattern Chains, Weft Needles & Shed Cams",
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#ffffff",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(needleLoomJsonLd) }}
      />

      <Header />

      <main style={{ flex: 1 }}>
        {/* Hero Banner */}
        <section
          style={{
            backgroundColor: "#0b1f36",
            color: "#ffffff",
            padding: "3.5rem clamp(2rem, 6vw, 5rem)",
            borderBottom: "3px solid #1e7fd4",
          }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <nav
              aria-label="Breadcrumb"
              style={{
                fontSize: "0.8rem",
                color: "#94a3b8",
                marginBottom: "0.75rem",
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
              }}
            >
              <Link href="/" style={{ color: "#38a8f5", textDecoration: "none", fontWeight: 600 }}>
                Home
              </Link>
              <span>/</span>
              <span aria-current="page" style={{ color: "#e2e8f0" }}>
                Needle Loom
              </span>
            </nav>

            <h1
              style={{
                fontSize: "clamp(1.85rem, 3.6vw, 2.6rem)",
                fontWeight: 900,
                margin: "0 0 0.75rem 0",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Needle Loom Machine Manufacturer &amp; Narrow Fabric Weaving Machine
            </h1>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1rem",
                maxWidth: 760,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {COMPANY_CONFIG.name} is a leading <strong>Needle Loom Manufacturer</strong> and{" "}
              <strong>Needle Loom Supplier</strong> in <strong>Modinagar</strong> &amp;{" "}
              <strong>Ghaziabad</strong>, delivering <strong>High Speed Needle Loom</strong> and{" "}
              <strong>Automatic Needle Loom Machine</strong> solutions across <strong>India</strong>.
            </p>
          </div>
        </section>

        {/* 2-Column Feature Section with Generated Image */}
        <section
          style={{
            padding: "4rem clamp(2rem, 6vw, 5rem)",
            backgroundColor: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              maxWidth: 1180,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2.5rem",
              alignItems: "center",
            }}
          >
            {/* Left Content */}
            <div>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "#f28c28",
                  display: "block",
                  marginBottom: "0.4rem",
                }}
              >
                Narrow Fabric Weaving Solutions
              </span>
              <h2
                style={{
                  color: "#0b1f36",
                  fontSize: "clamp(1.45rem, 2.6vw, 1.95rem)",
                  fontWeight: 900,
                  margin: "0 0 1rem 0",
                  lineHeight: 1.25,
                }}
              >
                Built for Speed, Stability &amp; Long Production Runs
              </h2>
              <p
                style={{
                  color: "#475569",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  margin: "0 0 1.25rem 0",
                }}
              >
                As a trusted <strong>Narrow Fabric Loom Manufacturer</strong> and{" "}
                <strong>Tape Weaving Machine Manufacturer</strong>, we build{" "}
                <strong>Industrial Needle Loom</strong> units including{" "}
                <strong>Elastic Tape Making Machine</strong>, <strong>Webbing Loom Machine</strong>,
                and <strong>Ribbon Weaving Machine</strong> models with rigid cast-iron frames and
                precision <strong>Narrow Fabric Machinery</strong> components.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                  gap: "0.65rem",
                }}
              >
                {applications.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: "#f8fafc",
                      border: "1px solid #cbdceb",
                      borderRadius: 6,
                      padding: "0.6rem 0.85rem",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      color: "#1e293b",
                    }}
                  >
                    &#10003; {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Generated Image */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 370,
                borderRadius: 10,
                overflow: "hidden",
                border: "2px solid #103b64",
                boxShadow: "0 12px 28px rgba(16, 59, 100, 0.14)",
                backgroundColor: "#0b1f36",
              }}
            >
              <img
                src="https://3.imimg.com/data3/RN/AV/MY-773694/ytb-t2-110-high-speed-curtain-tape-needle-loom.jpg"
                alt="High-speed narrow fabric needle loom machine"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
              {/* Company Logo Badge */}
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  borderRadius: 8,
                  padding: "4px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
                  border: "1px solid #cbdceb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src="/img/logo.jpg"
                  alt="MS Engineering Works Logo"
                  width={48}
                  height={48}
                  style={{ objectFit: "contain", borderRadius: 4 }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Machine Configurations */}
        <section
          style={{
            padding: "3.5rem clamp(2rem, 6vw, 5rem)",
            backgroundColor: "#f4f8fc",
            borderBottom: "1px solid #cbdceb",
          }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2
              style={{
                color: "#0b1f36",
                fontSize: "clamp(1.45rem, 2.6vw, 1.95rem)",
                fontWeight: 900,
                margin: "0 0 1.5rem 0",
              }}
            >
              Available Needle Loom Configurations
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {models.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #cbdceb",
                    borderRadius: 8,
                    padding: "1.5rem",
                    boxShadow: "0 4px 12px rgba(16, 59, 100, 0.05)",
                  }}
                >
                  <h3 style={{ margin: "0 0 0.4rem 0", fontSize: "1.08rem", fontWeight: 800, color: "#0b1f36" }}>
                    {m.name}
                  </h3>
                  <div style={{ fontSize: "1.05rem", fontWeight: 900, color: "#1e7fd4", marginBottom: "0.5rem" }}>
                    {m.price}
                  </div>
                  <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: 1.5 }}>
                    {m.specs}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Locations SEO Section */}
        <section
          style={{
            padding: "3.5rem clamp(2rem, 6vw, 5rem)",
            backgroundColor: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2
              style={{
                color: "#0b1f36",
                fontSize: "clamp(1.4rem, 2.6vw, 1.85rem)",
                fontWeight: 900,
                margin: "0 0 0.75rem 0",
              }}
            >
              Needle Loom Machine India &mdash; Serving Modinagar, Ghaziabad &amp; Nationwide
            </h2>
            <p
              style={{
                color: "#475569",
                fontSize: "0.95rem",
                lineHeight: 1.65,
                margin: "0 0 1.5rem 0",
                maxWidth: 880,
              }}
            >
              Whether you are looking for a <strong>Needle Loom Manufacturer in Modinagar</strong>, a{" "}
              <strong>Needle Loom Supplier in Ghaziabad</strong>, or reliable{" "}
              <strong>Textile Weaving Machinery</strong> anywhere in <strong>India</strong>, our
              workshop provides complete <strong>Needle Loom Machine</strong> manufacturing,
              installation support, and genuine spare parts.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1rem",
              }}
            >
              <div style={{ padding: "1.1rem", backgroundColor: "#f8fafc", border: "1px solid #cbdceb", borderRadius: 8 }}>
                <h3 style={{ margin: "0 0 0.35rem 0", fontSize: "1rem", fontWeight: 800, color: "#103b64" }}>
                  Modinagar, Uttar Pradesh
                </h3>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: 1.5 }}>
                  Direct factory unit for Needle Loom Machine Manufacturer Modinagar, Elastic Tape Making Machine, and Ribbon Weaving Machine spares.
                </p>
              </div>
              <div style={{ padding: "1.1rem", backgroundColor: "#f8fafc", border: "1px solid #cbdceb", borderRadius: 8 }}>
                <h3 style={{ margin: "0 0 0.35rem 0", fontSize: "1rem", fontWeight: 800, color: "#103b64" }}>
                  Ghaziabad &amp; Delhi NCR
                </h3>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: 1.5 }}>
                  Fast delivery &amp; technical support for Narrow Fabric Weaving Machine Ghaziabad, Webbing Loom Machine, and Industrial Needle Loom.
                </p>
              </div>
              <div style={{ padding: "1.1rem", backgroundColor: "#f8fafc", border: "1px solid #cbdceb", borderRadius: 8 }}>
                <h3 style={{ margin: "0 0 0.35rem 0", fontSize: "1rem", fontWeight: 800, color: "#103b64" }}>
                  Pan-India Supply
                </h3>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: 1.5 }}>
                  Trusted Needle Loom Machine India supplier for Automatic Needle Loom Machine and Narrow Fabric Machinery across India.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
