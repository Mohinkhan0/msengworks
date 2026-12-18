import React from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import ContactSection from "../components/ContactSection";
import { COMPANY_CONFIG } from "../data/companyData";

export const metadata = {
  title: "Contact Us — Lathe Work & Needle Loom Workshop Modinagar",
  description: `Contact ${COMPANY_CONFIG.name} in ${COMPANY_CONFIG.address.area}, ${COMPANY_CONFIG.address.city}, ${COMPANY_CONFIG.address.state}. Call ${COMPANY_CONFIG.phoneDisplay} or ${COMPANY_CONFIG.secondaryPhone} for lathe machine work, needle loom manufacturing, spare parts, and die making.`,
  keywords: [
    "MS Engineering Works contact",
    "lathe machine work Modinagar",
    "kharad work Modinagar",
    "needle loom manufacturer Uttar Pradesh",
    "needle loom spare parts Modinagar",
    "die making workshop Modinagar",
    "industrial machining Adarsh Nagar Modinagar",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | ${COMPANY_CONFIG.name}`,
    description: `Get in touch with ${COMPANY_CONFIG.name} (${COMPANY_CONFIG.address.city}, ${COMPANY_CONFIG.address.state}) for precision lathe work, needle loom machines, spare parts, and custom die making.`,
    url: `${COMPANY_CONFIG.canonicalUrl}/contact`,
    siteName: COMPANY_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Contact Us | ${COMPANY_CONFIG.name}`,
    description: `Call ${COMPANY_CONFIG.phoneDisplay} / ${COMPANY_CONFIG.secondaryPhone} or visit our Modinagar workshop for industrial machining and needle loom solutions.`,
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${COMPANY_CONFIG.canonicalUrl}/contact#webpage`,
      url: `${COMPANY_CONFIG.canonicalUrl}/contact`,
      name: `Contact Us | ${COMPANY_CONFIG.name}`,
      description: `Official contact page for ${COMPANY_CONFIG.name} in ${COMPANY_CONFIG.address.city}, ${COMPANY_CONFIG.address.state}.`,
      isPartOf: {
        "@id": `${COMPANY_CONFIG.canonicalUrl}/#website`,
      },
      mainEntity: {
        "@type": "LocalBusiness",
        name: COMPANY_CONFIG.name,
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
          name: "Contact Us",
          item: `${COMPANY_CONFIG.canonicalUrl}/contact`,
        },
      ],
    },
  ],
};

export default function ContactPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <Header />

      <main style={{ flex: 1 }}>
        {/* Page Banner with Semantic Breadcrumb & H1 */}
        <section
          aria-label="Contact Page Header"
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
                Contact Us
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
              Contact {COMPANY_CONFIG.name} &mdash; {COMPANY_CONFIG.address.city}
            </h1>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "0.95rem",
                maxWidth: 680,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Reach out to our workshop in {COMPANY_CONFIG.address.area}, {COMPANY_CONFIG.address.city} for precision lathe job work, needle loom machines, spare parts, or custom die manufacturing.
            </p>
          </div>
        </section>

        {/* Contact Details & Enquiry Form */}
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
