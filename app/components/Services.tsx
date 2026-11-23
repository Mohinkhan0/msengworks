"use client";

import React from "react";
import Image from "next/image";
import {
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { SERVICES_DATA } from "../data/companyData";

export default function Services() {
  return (
    <section
      id="services"
      aria-label="Our Industrial Manufacturing & Engineering Services"
      style={{
        backgroundColor: "#f4f8fc",
        padding: "3.75rem clamp(2rem, 6vw, 5rem)",
        borderTop: "1px solid #cbdceb",
        borderBottom: "1px solid #cbdceb",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", width: "100%" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 2.25rem auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.25rem 0.85rem",
              borderRadius: 9999,
              backgroundColor: "#103b64",
              color: "#38a8f5",
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              marginBottom: "0.6rem",
              boxShadow: "0 2px 6px rgba(16, 59, 100, 0.15)",
            }}
          >
            <Sparkles style={{ width: 13, height: 13, color: "#f28c28" }} />
            <span>Industrial Capabilities</span>
          </div>

          <h2
            style={{
              color: "#0b1f36",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              margin: "0 0 0.5rem 0",
            }}
          >
            Our Engineering <span style={{ color: "#1e7fd4" }}>Services</span>
          </h2>

          <p
            style={{
              color: "#475569",
              fontSize: "0.92rem",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Delivering high-precision lathe machining, custom needle loom machine manufacturing, 
            tool &amp; die making, and heavy fabrication engineered to exacting industrial tolerances.
          </p>
        </div>

        {/* 6 Services Grid (Clean Compact Cards without buttons) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {SERVICES_DATA.map((service, index) => (
            <article
              key={service.id}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: 10,
                border: "1px solid #cbdceb",
                overflow: "hidden",
                boxShadow: "0 4px 14px rgba(16, 59, 100, 0.06)",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              {/* Card Image */}
              <div
                style={{
                  position: "relative",
                  height: 140,
                  width: "100%",
                  backgroundColor: "#0b1f36",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(11,31,54,0.1) 0%, rgba(11,31,54,0.7) 100%)",
                  }}
                />

                {/* Badge */}
                <div
                  style={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    backgroundColor: "rgba(11, 31, 54, 0.9)",
                    color: "#38a8f5",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    padding: "0.22rem 0.55rem",
                    borderRadius: 4,
                    border: "1px solid rgba(56, 168, 245, 0.3)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {service.tag}
                </div>

                {/* Number */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 6,
                    right: 10,
                    fontSize: "1.25rem",
                    fontWeight: 900,
                    color: "rgba(255, 255, 255, 0.8)",
                    fontFamily: "var(--font-mono), monospace",
                    lineHeight: 1,
                  }}
                >
                  0{index + 1}
                </div>
              </div>

              {/* Card Content (No Bottom Buttons) */}
              <div
                style={{
                  padding: "1.1rem 1.2rem",
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  gap: "0.65rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 800,
                    color: "#0b1f36",
                    lineHeight: 1.25,
                    margin: 0,
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "#64748b",
                    lineHeight: 1.45,
                    margin: 0,
                  }}
                >
                  {service.shortDescription}
                </p>

                {/* Features List */}
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0.2rem 0 0 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                    borderTop: "1px solid #f1f5f9",
                    paddingTop: "0.6rem",
                  }}
                >
                  {service.features.slice(0, 3).map((feature, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.45rem",
                        fontSize: "0.78rem",
                        color: "#334155",
                        lineHeight: 1.35,
                      }}
                    >
                      <CheckCircle2
                        style={{
                          width: 14,
                          height: 14,
                          color: "#1e7fd4",
                          flexShrink: 0,
                          marginTop: 1.5,
                        }}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
