import React from "react";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import ContactSection from "../components/ContactSection";
import { COMPANY_CONFIG } from "../data/companyData";

export const metadata = {
  title: "Lathe Machine Work & Precision Turning Job Work | Modinagar, Ghaziabad, India",
  description:
    "Looking for lathe machine job work near me? MS Engineering Works is a trusted machine shop in Modinagar, Ghaziabad offering industrial lathe work, precision turning job work, metal turning, custom shaft manufacturing, and shaft turning services across India.",
  keywords: [
    "Lathe Machine Work",
    "Lathe Machine Work Modinagar",
    "Lathe Machine Work Ghaziabad",
    "Lathe machine job work near me",
    "Lathe Job Work",
    "Lathe Job Work Modinagar",
    "Lathe Job Work Ghaziabad",
    "lathe job work India",
    "Precision turning job work",
    "Precision turning job work Modinagar",
    "Precision turning job work Ghaziabad",
    "Machine Shop",
    "Machine Shop Modinagar",
    "Machine Shop Ghaziabad",
    "Custom shaft manufacturing",
    "Custom shaft manufacturing India",
    "Industrial lathe work",
    "Industrial lathe work Ghaziabad",
    "Metal Turning",
    "Metal Turning Modinagar",
    "Shaft turning services",
    "Shaft turning services India",
  ],
  alternates: {
    canonical: "/lathe-machine-job-work",
  },
  openGraph: {
    title: "Lathe Machine Work & Shaft Turning Services | Modinagar, Ghaziabad, India",
    description:
      "Precision turning job work, custom shaft manufacturing, metal turning, and industrial lathe work in Modinagar, Ghaziabad, and across India.",
    url: `${COMPANY_CONFIG.canonicalUrl}/lathe-machine-job-work`,
    siteName: COMPANY_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
};

const latheJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Lathe Machine Work & Precision Turning Job Work",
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
    "Lathe Machine Work",
    "Lathe Job Work",
    "Precision turning job work",
    "Custom shaft manufacturing",
    "Shaft turning services",
    "Metal Turning",
    "Industrial lathe work",
  ],
};

export default function LatheMachineJobWorkPage() {
  const capabilities = [
    {
      title: "Precision Turning Job Work",
      desc: "Micro-tolerance turning, facing, boring, and threading on heavy-duty center lathe machines for industrial components.",
    },
    {
      title: "Custom Shaft Manufacturing",
      desc: "End-to-end custom shaft manufacturing and shaft turning services for rollers, spindles, and heavy machinery drives.",
    },
    {
      title: "Metal Turning & Kharad Work",
      desc: "Accurate metal turning in Mild Steel, EN8, EN19, EN31, Stainless Steel (SS304/SS316), Brass, and Cast Iron.",
    },
    {
      title: "Industrial Lathe Work",
      desc: "Single-piece prototype machining to bulk batch lathe job work for factories in Modinagar, Ghaziabad, and across India.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(latheJsonLd) }}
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
            <p
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#38a8f5",
                margin: "0 0 0.5rem 0",
              }}
            >
              Machine Shop &bull; Modinagar &bull; Ghaziabad &bull; India
            </p>
            <h1
              style={{
                fontSize: "clamp(1.85rem, 3.6vw, 2.6rem)",
                fontWeight: 900,
                margin: "0 0 0.75rem 0",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Lathe Machine Work &amp; Precision Turning Job Work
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
              {COMPANY_CONFIG.name} is a leading <strong>Machine Shop</strong> in{" "}
              <strong>Modinagar</strong> &amp; <strong>Ghaziabad</strong> providing reliable{" "}
              <strong>Lathe Job Work</strong>, <strong>Metal Turning</strong>,{" "}
              <strong>Custom Shaft Manufacturing</strong>, and{" "}
              <strong>Shaft Turning Services</strong> across <strong>India</strong>.
            </p>
          </div>
        </section>

        {/* Left Content + Right Lathe Machine Image Section */}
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
            {/* Left Side Content */}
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
                Reliable Machine Shop for Custom Shaft Manufacturing &amp; Metal Turning
              </h2>
              <p
                style={{
                  color: "#475569",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  margin: "0 0 1rem 0",
                }}
              >
                At <strong>{COMPANY_CONFIG.name}</strong>, our heavy-duty center lathe machines
                handle both single-piece prototypes and bulk industrial production. Whether you need{" "}
                <strong>precision turning job work</strong>, <strong>custom shaft manufacturing</strong>,
                or <strong>shaft turning services</strong>, we maintain strict dimensional accuracy
                and clean surface finishes.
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
                <li>&#10003; Micro-tolerance turning down to &plusmn;0.01 mm</li>
                <li>&#10003; Shafts, rollers, bushes, collars, flanges &amp; threaded spindles</li>
                <li>&#10003; Mild Steel, EN8, EN19, EN31, SS304, Brass &amp; Cast Iron</li>
                <li>&#10003; Fast turnaround for Modinagar, Ghaziabad &amp; pan-India orders</li>
              </ul>
            </div>

            {/* Right Side Lathe Machine Image */}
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
                src="/img/kharad.jpg"
                alt="Lathe machine work and precision metal turning at MS Engineering Works Modinagar"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section
          style={{
            padding: "4rem clamp(2rem, 6vw, 5rem)",
            backgroundColor: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2
              style={{
                color: "#0b1f36",
                fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
                fontWeight: 900,
                margin: "0 0 0.75rem 0",
              }}
            >
              Industrial Lathe Work &amp; Shaft Turning Services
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
              If you are searching for <strong>lathe machine job work near me</strong> in{" "}
              <strong>Modinagar</strong>, <strong>Ghaziabad</strong>, or need bulk{" "}
              <strong>lathe job work India</strong>, our workshop delivers consistent accuracy
              for shafts, bushes, rollers, flanges, and custom mechanical parts.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {capabilities.map((item, idx) => (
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
                      fontSize: "1.1rem",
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
              Lathe Machine Work in Modinagar, Ghaziabad &amp; Across India
            </h2>
            <p
              style={{
                color: "#475569",
                fontSize: "0.95rem",
                lineHeight: 1.65,
                margin: "0 0 1.5rem 0",
                maxWidth: 860,
              }}
            >
              Our <strong>Machine Shop in Modinagar</strong> serves industrial clients across{" "}
              <strong>Ghaziabad</strong>, Meerut, Delhi NCR, and all over <strong>India</strong>.
              Whether you need <strong>Precision Turning Job Work in Modinagar</strong>,{" "}
              <strong>Industrial Lathe Work in Ghaziabad</strong>, or{" "}
              <strong>Custom Shaft Manufacturing &amp; Shaft Turning Services in India</strong>,
              we deliver accurate <strong>Metal Turning</strong> and <strong>Lathe Job Work</strong>{" "}
              on schedule.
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
                  Modinagar Machine Shop
                </h3>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: 1.5 }}>
                  Direct workshop support for Lathe Machine Work Modinagar, Metal Turning Modinagar, and urgent local repairs.
                </p>
              </div>
              <div style={{ padding: "1.1rem", backgroundColor: "#f8fafc", border: "1px solid #cbdceb", borderRadius: 8 }}>
                <h3 style={{ margin: "0 0 0.35rem 0", fontSize: "1rem", fontWeight: 800, color: "#103b64" }}>
                  Ghaziabad Industrial Area
                </h3>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: 1.5 }}>
                  Fast pickup and delivery for Lathe Job Work Ghaziabad, Precision turning job work Ghaziabad, and Industrial lathe work.
                </p>
              </div>
              <div style={{ padding: "1.1rem", backgroundColor: "#f8fafc", border: "1px solid #cbdceb", borderRadius: 8 }}>
                <h3 style={{ margin: "0 0 0.35rem 0", fontSize: "1rem", fontWeight: 800, color: "#103b64" }}>
                  Pan-India Supply
                </h3>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: 1.5 }}>
                  Bulk lathe job work India, Custom shaft manufacturing India, and Shaft turning services India with strict quality checks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Quote Section */}
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
