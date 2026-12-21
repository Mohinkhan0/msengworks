import React from "react";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { COMPANY_CONFIG } from "./data/companyData";

export const metadata = {
  title: `Page Not Found (404) | ${COMPANY_CONFIG.shortName}`,
  description: `The page you are looking for could not be found on ${COMPANY_CONFIG.name}.`,
};

export default function NotFound() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#f4f8fc",
      }}
    >
      <Header />

      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: 560,
            width: "100%",
            backgroundColor: "#ffffff",
            borderRadius: 12,
            border: "1px solid #cbdceb",
            boxShadow: "0 12px 32px rgba(16, 59, 100, 0.08)",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#0b1f36",
              color: "#38a8f5",
              fontSize: "0.78rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              padding: "0.35rem 0.9rem",
              borderRadius: 9999,
              marginBottom: "1rem",
            }}
          >
            Error 404
          </div>

          <h1
            style={{
              color: "#0b1f36",
              fontSize: "clamp(1.75rem, 3.5vw, 2.25rem)",
              fontWeight: 900,
              margin: "0 0 0.75rem 0",
              letterSpacing: "-0.02em",
            }}
          >
            Page Not Found
          </h1>

          <p
            style={{
              color: "#475569",
              fontSize: "0.95rem",
              lineHeight: 1.6,
              margin: "0 0 2rem 0",
            }}
          >
            The page you are looking for might have been moved or does not exist. Use the links
            below to return to our workshop pages.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.85rem",
            }}
          >
            <Link
              href="/"
              style={{
                backgroundColor: "#103b64",
                color: "#ffffff",
                fontSize: "0.9rem",
                fontWeight: 700,
                padding: "0.75rem 1.5rem",
                borderRadius: 6,
                textDecoration: "none",
                boxShadow: "0 4px 12px rgba(16, 59, 100, 0.2)",
              }}
            >
              Back to Home
            </Link>

            <Link
              href="/contact"
              style={{
                backgroundColor: "#ffffff",
                color: "#103b64",
                border: "1.5px solid #103b64",
                fontSize: "0.9rem",
                fontWeight: 700,
                padding: "0.75rem 1.5rem",
                borderRadius: 6,
                textDecoration: "none",
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
