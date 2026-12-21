import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { COMPANY_CONFIG, SERVICES_DATA } from "../data/companyData";

export const metadata = {
  title: "About Us — Lathe Machine Work & Needle Loom Manufacturer in Modinagar, Ghaziabad",
  description: `Learn about ${COMPANY_CONFIG.name} in ${COMPANY_CONFIG.address.city}, ${COMPANY_CONFIG.address.state}. Established in ${COMPANY_CONFIG.foundedYear}, we are a leading machine shop for lathe machine work, kharad job work, needle loom manufacturing, spare parts, and custom die making across Ghaziabad and India.`,
  keywords: [
    "About MS Engineering Works",
    "MS Engineering Works Modinagar",
    "Lathe Machine Work Modinagar",
    "Kharad Machine Work Modinagar",
    "Lathe Job Work Ghaziabad",
    "Needle Loom Machine Manufacturer India",
    "Needle Loom Spare Parts Manufacturer",
    "Tool and Die Making Workshop Modinagar",
    "Precision Turning Job Work",
    "Custom Shaft Manufacturing India",
    "Industrial Machine Repairing Services",
    "Welding and Fabrication Workshop",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${COMPANY_CONFIG.name} — Modinagar, Ghaziabad`,
    description: `Trusted precision machining, needle loom manufacturing, and tool & die workshop in ${COMPANY_CONFIG.address.city}, ${COMPANY_CONFIG.address.state} since ${COMPANY_CONFIG.foundedYear}.`,
    url: `${COMPANY_CONFIG.canonicalUrl}/about`,
    siteName: COMPANY_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `About Us | ${COMPANY_CONFIG.name}`,
    description: `Precision lathe machine work, needle loom manufacturing, and die making in Modinagar, Ghaziabad, and across India.`,
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${COMPANY_CONFIG.canonicalUrl}/about#webpage`,
      url: `${COMPANY_CONFIG.canonicalUrl}/about`,
      name: `About Us | ${COMPANY_CONFIG.name}`,
      description: `Company profile and workshop capabilities of ${COMPANY_CONFIG.name} in Modinagar, Uttar Pradesh.`,
      isPartOf: {
        "@id": `${COMPANY_CONFIG.canonicalUrl}/#website`,
      },
      mainEntity: {
        "@type": "LocalBusiness",
        name: COMPANY_CONFIG.name,
        foundingDate: COMPANY_CONFIG.foundedYear,
        founder: {
          "@type": "Person",
          name: "Mursaleem",
        },
        telephone: [COMPANY_CONFIG.phoneRaw, COMPANY_CONFIG.secondaryPhoneRaw],
        email: COMPANY_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY_CONFIG.address.street,
          addressLocality: COMPANY_CONFIG.address.city,
          addressRegion: COMPANY_CONFIG.address.state,
          postalCode: COMPANY_CONFIG.address.postalCode,
          addressCountry: "IN",
        },
        areaServed: ["Modinagar", "Ghaziabad", "Uttar Pradesh", "India"],
      },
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
          name: "About Us",
          item: `${COMPANY_CONFIG.canonicalUrl}/about`,
        },
      ],
    },
  ],
};

export default function AboutPage() {
  const strengths = [
    {
      title: "Precision Lathe & Kharad Work",
      desc: "Micro-tolerance turning, boring, facing, and custom shaft manufacturing for factories in Modinagar, Ghaziabad, and across India.",
    },
    {
      title: "Needle Loom Manufacturing & Spares",
      desc: "Complete high-speed narrow fabric needle loom machines and 100% interchangeable spare parts built for 24/7 textile production.",
    },
    {
      title: "Custom Tool & Die Making",
      desc: "Hardened D2 and HCHCr stamping, punching, and blanking dies engineered for long cycle life and burr-free output.",
    },
    {
      title: "Direct B2B Workshop Pricing",
      desc: "No middlemen—direct factory support, fast turnaround, and strict confidentiality for your mechanical drawings and samples.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <Header />

      <main style={{ flex: 1 }}>
        {/* Page Banner with Breadcrumb & H1 */}
        <section
          aria-label="About Page Header"
          style={{
            backgroundColor: "#0b1f36",
            color: "#ffffff",
            padding: "3rem clamp(2rem, 6vw, 5rem)",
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
                About Us
              </span>
            </nav>

            <h1
              style={{
                fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)",
                fontWeight: 900,
                margin: "0 0 0.6rem 0",
                letterSpacing: "-0.02em",
              }}
            >
              About {COMPANY_CONFIG.name} &mdash; {COMPANY_CONFIG.address.city}
            </h1>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "0.95rem",
                maxWidth: 700,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Founded by <strong>Mursaleem</strong> in {COMPANY_CONFIG.foundedYear}, serving industrial clients in {COMPANY_CONFIG.address.city}, Ghaziabad, and across India with precision lathe machine work, needle loom manufacturing, spare parts, and custom die making.
            </p>
          </div>
        </section>

        {/* Main About Section */}
        <AboutSection />

        {/* Compact Our Services Section (Only for About Us Page) */}
        <section
          aria-label="Our Services"
          style={{
            backgroundColor: "#f4f8fc",
            padding: "3.5rem clamp(2rem, 6vw, 5rem)",
            borderTop: "1px solid #cbdceb",
            borderBottom: "1px solid #cbdceb",
          }}
        >
          <div style={{ maxWidth: 1020, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <h2
                style={{
                  color: "#0b1f36",
                  fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
                  fontWeight: 900,
                  margin: "0 0 0.5rem 0",
                }}
              >
                Our Engineering <span style={{ color: "#1e7fd4" }}>Services</span>
              </h2>
              <p
                style={{
                  color: "#475569",
                  fontSize: "0.9rem",
                  maxWidth: 620,
                  margin: "0 auto",
                  lineHeight: 1.5,
                }}
              >
                Precision lathe machining, needle loom manufacturing, spare parts, and custom die making.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                gap: "1rem",
              }}
            >
              {SERVICES_DATA.map((service) => (
                <article
                  key={service.id}
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: 8,
                    border: "1px solid #cbdceb",
                    overflow: "hidden",
                    boxShadow: "0 3px 10px rgba(16, 59, 100, 0.06)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      height: 115,
                      width: "100%",
                      backgroundColor: "#0b1f36",
                    }}
                  >
                    <Image
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      style={{ objectFit: "cover" }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        backgroundColor: "rgba(11, 31, 54, 0.88)",
                        color: "#38a8f5",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        padding: "0.18rem 0.45rem",
                        borderRadius: 4,
                      }}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <div style={{ padding: "0.9rem 1rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <h3
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 800,
                        color: "#0b1f36",
                        margin: 0,
                        lineHeight: 1.3,
                      }}
                    >
                      {service.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.78rem",
                        color: "#64748b",
                        lineHeight: 1.45,
                        margin: 0,
                      }}
                    >
                      {service.shortDescription}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Workshop Strengths & SEO Content */}
        <section
          aria-label="Our Workshop Strengths"
          style={{
            backgroundColor: "#f8fafc",
            padding: "3.5rem clamp(2rem, 6vw, 5rem)",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2
              style={{
                color: "#0b1f36",
                fontSize: "clamp(1.45rem, 2.6vw, 1.95rem)",
                fontWeight: 900,
                margin: "0 0 0.75rem 0",
              }}
            >
              Why Industries Trust Our Machine Shop
            </h2>
            <p
              style={{
                color: "#475569",
                fontSize: "0.95rem",
                maxWidth: 780,
                lineHeight: 1.6,
                margin: "0 0 2rem 0",
              }}
            >
              From <strong>precision turning job work</strong> and{" "}
              <strong>industrial machine repairing</strong> to complete{" "}
              <strong>needle loom spare parts manufacturing</strong>, our workshop combines
              experienced machinists with strict quality inspection.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {strengths.map((item, idx) => (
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
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
