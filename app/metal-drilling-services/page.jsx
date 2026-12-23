import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import ContactSection from "../components/ContactSection";
import { COMPANY_CONFIG } from "../data/companyData";

export const metadata = {
  title: "Metal Drilling & Boring Services | Modinagar, Ghaziabad, India",
  description:
    "Precision metal drilling services, radial drilling, line boring, and counterboring in Modinagar, Ghaziabad, and across India. MS Engineering Works.",
  keywords: [
    "Metal Drilling Services",
    "Metal Drilling Services Modinagar",
    "Metal Drilling Services Ghaziabad",
    "Radial Drilling Job Work",
    "Industrial Drilling Services",
    "Precision Boring Services",
    "Precision Hole Making",
    "MS Engineering Works",
  ],
  alternates: {
    canonical: "/metal-drilling-services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Metal Drilling & Boring Services | MS Engineering Works",
    description:
      "Radial drilling, deep hole drilling, and precision boring services for industrial components in Modinagar, Ghaziabad, and across India.",
    url: `${COMPANY_CONFIG.canonicalUrl}/metal-drilling-services`,
    siteName: COMPANY_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/img/metal-drilling.jpg",
        width: 1200,
        height: 630,
        alt: "Industrial radial metal drilling machine at MS Engineering Works",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Metal Drilling & Boring Services | MS Engineering Works",
    description:
      "Radial drilling, PCD drilling, precision boring, and tapping services in Modinagar, Ghaziabad, and across India.",
    images: ["/img/metal-drilling.jpg"],
  },
};

const drillingJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Metal Drilling & Boring Services",
  provider: {
    "@type": "LocalBusiness",
    name: COMPANY_CONFIG.name,
    telephone: [COMPANY_CONFIG.phoneRaw, COMPANY_CONFIG.secondaryPhoneRaw],
    email: COMPANY_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_CONFIG.address,
      addressLocality: "Modinagar",
      addressRegion: "UP",
      addressCountry: "IN",
    },
  },
  areaServed: ["Modinagar", "Ghaziabad", "Delhi NCR", "India"],
  serviceType: "Metal Drilling & Boring",
};

const capabilities = [
  {
    title: "Radial Drilling",
    desc: "Heavy-duty radial drilling for large plates, machine frames, flanges, and structural steel components with accurate pitch circle diameter (PCD) alignment.",
  },
  {
    title: "Precision Boring & Reaming",
    desc: "Close-tolerance hole boring, line boring, and reaming for bearing housings, bushes, and gearboxes.",
  },
  {
    title: "Counterboring & Tapping",
    desc: "Clean counterboring, countersinking, and internal threading (metric & imperial) for industrial fasteners.",
  },
];

const materials = [
  "Mild Steel (MS)",
  "EN8 / EN19 / EN24 / EN31",
  "Stainless Steel (SS304 / SS316)",
  "Cast Iron (CI)",
  "Brass & Bronze",
  "Aluminium Alloys",
];

const faqs = [
  {
    q: "What types of metal drilling services do you offer in Modinagar & Ghaziabad?",
    a: "We offer radial drilling, multi-hole PCD drilling, precision boring, reaming, counterboring, countersinking, and internal tapping for industrial plates, flanges, shafts, and machine frames.",
  },
  {
    q: "Which metals can you drill and bore?",
    a: "We machine Mild Steel (MS), EN8, EN19, EN24, EN31, Stainless Steel (SS304/SS316), Cast Iron, Brass, Bronze, and Aluminium alloys.",
  },
  {
    q: "Do you accept single-piece prototypes as well as bulk job work?",
    a: "Yes, we handle both single-piece custom sample/drawing job work and high-volume batch production with strict dimensional accuracy.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function MetalDrillingServicesPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", color: "#0f172a" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(drillingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main>

      {/* Hero Section */}
      <section
        style={{
          backgroundColor: "#ffffff",
          color: "#0b1f36",
          padding: "4rem clamp(1rem, 4vw, 3.5rem)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                display: "inline-block",
                backgroundColor: "#eff6ff",
                color: "#103b64",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "0.35rem 0.75rem",
                borderRadius: 4,
                marginBottom: "1rem",
              }}
            >
              Precision Hole Making &amp; Boring
            </span>
            <h1
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: "1rem",
              }}
            >
              Metal Drilling &amp; Boring Services
            </h1>
            <p
              style={{
                color: "#475569",
                fontSize: "1rem",
                lineHeight: 1.7,
                marginBottom: "1.75rem",
              }}
            >
              High-accuracy radial drilling, multi-hole PCD drilling, precision boring, and tapping
              for industrial machinery parts, plates, and custom job work in Modinagar, Ghaziabad,
              and across India.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  "Hello MS Engineering Works, I need a quote for Metal Drilling Services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: "#1e7fd4",
                  color: "#ffffff",
                  padding: "0.75rem 1.5rem",
                  borderRadius: 4,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Get Drilling Quote
              </a>
              <Link
                href="/contact"
                style={{
                  border: "1px solid #1e7fd4",
                  color: "#103b64",
                  padding: "0.75rem 1.5rem",
                  borderRadius: 4,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Contact Workshop
              </Link>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              borderRadius: 8,
              overflow: "hidden",
              border: "1px solid #1e456d",
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
            }}
          >
            <Image
              src="/img/metal-drilling.jpg"
              alt="Industrial radial metal drilling machine in operation at MS Engineering Works"
              width={640}
              height={420}
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              priority
            />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section style={{ padding: "4rem clamp(1rem, 4vw, 3.5rem)", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              color: "#0b1f36",
              marginBottom: "0.5rem",
            }}
          >
            Our Drilling &amp; Boring Capabilities
          </h2>
          <p style={{ color: "#475569", marginBottom: "2rem", maxWidth: 700 }}>
            Equipped with radial drilling machines and vertical drilling/boring units for both
            single-piece prototypes and batch production.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {capabilities.map((item) => (
              <div
                key={item.title}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: 8,
                  padding: "1.5rem",
                  boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 700,
                    color: "#103b64",
                    marginBottom: "0.5rem",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ color: "#475569", fontSize: "0.925rem", lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section style={{ padding: "3.5rem clamp(1rem, 4vw, 3.5rem)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              color: "#0b1f36",
              marginBottom: "1.25rem",
            }}
          >
            Materials We Machine
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {materials.map((mat) => (
              <span
                key={mat}
                style={{
                  backgroundColor: "#eff6ff",
                  color: "#103b64",
                  border: "1px solid #bfdbfe",
                  padding: "0.5rem 1rem",
                  borderRadius: 4,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                }}
              >
                {mat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: "3.5rem clamp(1rem, 4vw, 3.5rem)", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              color: "#0b1f36",
              marginBottom: "1.25rem",
            }}
          >
            Frequently Asked Questions
          </h2>
          <div style={{ display: "grid", gap: "1rem" }}>
            {faqs.map((item) => (
              <div
                key={item.q}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: 8,
                  padding: "1.25rem 1.5rem",
                }}
              >
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#103b64", marginBottom: "0.4rem" }}>
                  {item.q}
                </h3>
                <p style={{ color: "#475569", fontSize: "0.925rem", lineHeight: 1.6, margin: 0 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      </main>
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
