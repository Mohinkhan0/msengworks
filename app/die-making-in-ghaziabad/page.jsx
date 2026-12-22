import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import ContactSection from "../components/ContactSection";
import { COMPANY_CONFIG } from "../data/companyData";

export const metadata = {
  title: "Die Manufacturer in Ghaziabad | Custom Tool & Die Making — MS Engineering Works",
  description:
    "Looking for a trusted Die Manufacturer in Ghaziabad? MS Engineering Works specializes in custom stamping dies, blanking dies, progressive press tools, and D2/HCHCr tool & die making for factories in Ghaziabad, Modinagar, Delhi NCR, and across India.",
  keywords: [
    "Die Making in Ghaziabad",
    "Die Manufacturer in Ghaziabad",
    "Tool and Die Making Ghaziabad",
    "Stamping Die Manufacturer Ghaziabad",
    "Blanking Die Ghaziabad",
    "Progressive Press Tool Ghaziabad",
    "Custom Die Making Modinagar",
    "Sheet Metal Die Maker Ghaziabad",
    "D2 HCHCr Die Manufacturer India",
  ],
  alternates: {
    canonical: "/die-making-in-ghaziabad",
  },
  openGraph: {
    title: "Die Manufacturer in Ghaziabad | Custom Tool & Die Making",
    description:
      "Precision stamping, blanking, piercing, and forming dies manufactured in D2/HCHCr tool steel for industrial units in Ghaziabad, Modinagar, and Delhi NCR.",
    url: `${COMPANY_CONFIG.canonicalUrl}/die-making-in-ghaziabad`,
    siteName: COMPANY_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Die Manufacturer in Ghaziabad | MS Engineering Works",
    description:
      "Custom stamping dies, blanking dies, and press tools in Ghaziabad & Modinagar with hardened D2/HCHCr tool steel.",
  },
};

const dieJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Tool & Die Manufacturing in Ghaziabad",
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
      areaServed: ["Ghaziabad", "Modinagar", "Delhi NCR", "Uttar Pradesh", "India"],
      serviceType: [
        "Tool and Die Making",
        "Stamping Die Manufacturing",
        "Blanking and Piercing Dies",
        "Progressive Press Tools",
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
          name: "Die Making in Ghaziabad",
          item: `${COMPANY_CONFIG.canonicalUrl}/die-making-in-ghaziabad`,
        },
      ],
    },
  ],
};

export default function DieInGhaziabadPage() {
  const dieServices = [
    {
      title: "Blanking & Piercing Dies",
      desc: "High-precision sheet metal blanking and piercing dies engineered for clean, burr-free cuts in high-volume press operations.",
    },
    {
      title: "Progressive Press Tools",
      desc: "Multi-stage progressive stamping dies designed for continuous, high-speed component production with tight repeatability.",
    },
    {
      title: "Forming & Bending Dies",
      desc: "Custom forming, drawing, and bending dies built to exact 2D/3D component drawings and sample tolerances.",
    },
    {
      title: "Die Re-Sharpening & Maintenance",
      desc: "Complete die overhauling, punch replacement, surface grinding, and alignment tuning for Ghaziabad & Modinagar factories.",
    },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dieJsonLd) }}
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
                Die Making in Ghaziabad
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
              Custom Tool &amp; Die Manufacturer in Ghaziabad
            </h1>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1rem",
                maxWidth: 740,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {COMPANY_CONFIG.name} delivers precision <strong>stamping dies</strong>,{" "}
              <strong>blanking dies</strong>, and <strong>progressive press tools</strong> for
              manufacturing units in <strong>Ghaziabad</strong>, <strong>Modinagar</strong>, and
              across <strong>Delhi NCR</strong>.
            </p>
          </div>
        </section>

        {/* 2-Column Overview + Die Image */}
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
            <div>
              <h2
                style={{
                  color: "#0b1f36",
                  fontSize: "clamp(1.45rem, 2.6vw, 1.95rem)",
                  fontWeight: 900,
                  margin: "0 0 1rem 0",
                  lineHeight: 1.25,
                }}
              >
                Hardened D2 &amp; HCHCr Dies Built for Long Production Life
              </h2>
              <p
                style={{
                  color: "#475569",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  margin: "0 0 1rem 0",
                }}
              >
                We manufacture custom sheet metal dies using premium{" "}
                <strong>D2, D3, and HCHCr tool steels</strong>, vacuum-hardened to{" "}
                <strong>58–62 HRC</strong> and finished with precision surface grinding for sharp
                cutting edges and long cycle life.
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.55rem",
                  color: "#1e293b",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                <li>&#10003; Blanking, piercing, forming &amp; progressive press tools</li>
                <li>&#10003; Hardened D2 &amp; HCHCr steel (58–62 HRC)</li>
                <li>&#10003; Precision ground guide pillars &amp; bushes</li>
                <li>&#10003; Fast pickup &amp; delivery across Ghaziabad &amp; Modinagar</li>
              </ul>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                height: 360,
                borderRadius: 10,
                overflow: "hidden",
                border: "2px solid #103b64",
                boxShadow: "0 12px 28px rgba(16, 59, 100, 0.14)",
                backgroundColor: "#0b1f36",
              }}
            >
              <Image
                src="/img/die.jpg"
                alt="Custom industrial stamping and blanking die manufacturing in Ghaziabad"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
                priority
              />
            </div>
          </div>
        </section>

        {/* Die Capabilities Grid */}
        <section
          style={{
            padding: "3.5rem clamp(2rem, 6vw, 5rem)",
            backgroundColor: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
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
              Our Die Making Services in Ghaziabad
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {dieServices.map((item, idx) => (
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
                  <h3
                    style={{
                      color: "#103b64",
                      fontSize: "1.08rem",
                      fontWeight: 800,
                      margin: "0 0 0.5rem 0",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      color: "#64748b",
                      fontSize: "0.875rem",
                      lineHeight: 1.55,
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
