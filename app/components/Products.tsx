"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Tag,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_CONFIG } from "../data/companyData";

interface NeedleLoomProduct {
  id: string;
  tag: string;
  heads: string;
  model: string;
  price: string;
  priceNote: string;
  description: string;
  quickSpecs: string[];
  moreSpecs: { label: string; value: string }[];
  imageUrl: string;
  imageAlt: string;
}

const NEEDLE_LOOM_PRODUCTS: NeedleLoomProduct[] = [
  {
    id: "loom-2-head",
    tag: "2-Head High-Speed",
    heads: "2 Heads",
    model: "2-Head High-Speed Needle Loom",
    price: "₹3.85 – 4.50 Lakh",
    priceNote: "Ex-factory workshop price",
    description:
      "Heavy-duty 2-head high-speed narrow fabric needle loom machine engineered for wide elastic tape, heavy luggage webbing, and industrial straps.",
    quickSpecs: [
      "2 Weaving Heads | Tape Width: up to 160 mm",
      "Operating Speeds: 800 – 1200 RPM",
      "Heavy cast iron frame with vibration damping",
    ],
    moreSpecs: [
      { label: "Heald Frames", value: "14 to 16 Frames option" },
      { label: "Motor Power", value: "1.5 kW / 2 HP Three Phase Induction" },
      { label: "Applications", value: "Elastic tape, nylon webbing, cargo straps & belts" },
      { label: "Braking System", value: "Automatic electromagnetic brake with yarn stop sensor" },
      { label: "Warranty & Support", value: "1-Year Machine Warranty & 100% Genuine Spares Availability" },
    ],
    imageUrl: "/img/loom.png",
    imageAlt: "2-Head High-Speed Needle Loom Machine 2/160 Configuration",
  },
  {
    id: "loom-4-head",
    tag: "4-Head High-Speed",
    heads: "4 Heads",
    model: "4-Head High-Speed Needle Loom",
    price: "₹4.85 Lakh",
    priceNote: "Starting from ₹4.85 – 5.40 Lakh",
    description:
      "High-production 4-head needle loom machine offering high output consistency for apparel elastics, ribbon webbing, and technical textiles.",
    quickSpecs: [
      "4 Weaving Heads | Tape Width: up to 130 mm",
      "Operating Speeds: 1000 – 1300 RPM",
      "High-precision link pattern chain & shed movement",
    ],
    moreSpecs: [
      { label: "Heald Frames", value: "12 to 16 Frames configuration" },
      { label: "Motor Power", value: "2.2 kW / 3 HP Heavy-Duty Induction Motor" },
      { label: "Applications", value: "Underwear elastics, satin ribbons, zipper tape & bandages" },
      { label: "Take-up Motion", value: "Dual knurled steel rollers with step-less gear regulator" },
      { label: "Warranty & Support", value: "1-Year Warranty & Free On-Site Commissioning Support" },
    ],
    imageUrl: "/img/loom.jpg",
    imageAlt: "4-Head High-Speed Needle Loom Machine 4/130 Configuration",
  },
  {
    id: "loom-12-head",
    tag: "12-Head High-Speed",
    heads: "12 Heads",
    model: "12-Head High-Speed Needle Loom",
    price: "₹6.85 – 7.50 Lakh",
    priceNote: "Contact supplier for final quotation",
    description:
      "Mass-production 12-head narrow fabric loom engineered to simultaneously weave 12 tapes with ultra-high output, minimal yarn friction, and zero thread breakage.",
    quickSpecs: [
      "12 Weaving Heads | Tape Width: up to 20 mm",
      "Ultra High-Speed: up to 1400+ RPM",
      "Simultaneous 12-line narrow tape production",
    ],
    moreSpecs: [
      { label: "Heald Frames", value: "8 to 14 Frames configuration" },
      { label: "Motor Power", value: "3.0 kW Heavy Duty with Inverter Speed Control" },
      { label: "Applications", value: "Satin ribbons, thin elastic cords, garment lace & border tape" },
      { label: "Yarn Stop Motion", value: "Infrared / micro-switch multi-drop pin auto stop system" },
      { label: "Warranty & Support", value: "1-Year Comprehensive Warranty, Factory Testing & Spares" },
    ],
    imageUrl: "/img/loom.png",
    imageAlt: "12-Head High-Speed 12/20 Configuration Needle Loom Machine",
  },
];

export default function Products() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="products"
      aria-label="Our Machinery and Products"
      style={{
        backgroundColor: "#ffffff",
        padding: "4rem clamp(2rem, 6vw, 5rem)",
        borderTop: "1px solid #e2e8f0",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", width: "100%" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 2.5rem auto" }}>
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
            <span>High-Speed Machinery Line</span>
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
            Our Machinery &amp; <span style={{ color: "#1e7fd4" }}>Products</span>
          </h2>

          <p
            style={{
              color: "#475569",
              fontSize: "0.92rem",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Precision manufactured high-speed needle loom machines in 2-Head, 4-Head, and 12-Head configurations with direct workshop pricing and warranty.
          </p>
        </div>

        {/* 3 Products Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: "1.5rem",
            alignItems: "start",
          }}
        >
          {NEEDLE_LOOM_PRODUCTS.map((product, index) => {
            const isExpanded = expandedCard === product.id;

            return (
              <article
                key={product.id}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: 10,
                  border: "1.5px solid #cbdceb",
                  overflow: "hidden",
                  boxShadow: isExpanded
                    ? "0 12px 30px rgba(16, 59, 100, 0.14)"
                    : "0 4px 16px rgba(16, 59, 100, 0.06)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.25s ease-in-out",
                }}
              >
                {/* Product Image */}
                <div
                  style={{
                    position: "relative",
                    height: 175,
                    width: "100%",
                    backgroundColor: "#0b1f36",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={product.imageUrl}
                    alt={product.imageAlt}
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
                      background: "linear-gradient(180deg, rgba(11,31,54,0.15) 0%, rgba(11,31,54,0.7) 100%)",
                    }}
                  />

                  {/* Tag on Image */}
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      backgroundColor: "rgba(11, 31, 54, 0.92)",
                      color: "#38a8f5",
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      padding: "0.25rem 0.6rem",
                      borderRadius: 4,
                      border: "1px solid rgba(56, 168, 245, 0.35)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {product.tag}
                  </div>

                  {/* Index */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 8,
                      right: 12,
                      fontSize: "1.3rem",
                      fontWeight: 900,
                      color: "rgba(255, 255, 255, 0.8)",
                      fontFamily: "var(--font-mono), monospace",
                      lineHeight: 1,
                    }}
                  >
                    0{index + 1}
                  </div>
                </div>

                {/* Card Body */}
                <div
                  style={{
                    padding: "1.2rem 1.25rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  {/* Model & Heads */}
                  <div>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "#f28c28",
                        display: "block",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {product.heads} &bull; Needle Loom
                    </span>

                    <h3
                      style={{
                        fontSize: "1.18rem",
                        fontWeight: 900,
                        color: "#0b1f36",
                        lineHeight: 1.25,
                        margin: 0,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {product.model}
                    </h3>
                  </div>

                  {/* Price Banner Box */}
                  <div
                    style={{
                      backgroundColor: "#f0f7ff",
                      border: "1px solid #bfdbfe",
                      borderRadius: 6,
                      padding: "0.55rem 0.8rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "0.68rem", color: "#64748b", fontWeight: 700, textTransform: "uppercase" }}>
                        Price Range
                      </div>
                      <div style={{ fontSize: "1.1rem", fontWeight: 900, color: "#103b64", letterSpacing: "-0.01em" }}>
                        {product.price}
                      </div>
                    </div>
                    <Tag style={{ width: 18, height: 18, color: "#1e7fd4" }} />
                  </div>

                  {/* Short Description */}
                  <p
                    style={{
                      fontSize: "0.8125rem",
                      color: "#64748b",
                      lineHeight: 1.45,
                      margin: 0,
                    }}
                  >
                    {product.description}
                  </p>

                  {/* Quick Specs */}
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.3rem",
                      borderTop: "1px solid #f1f5f9",
                      paddingTop: "0.55rem",
                    }}
                  >
                    {product.quickSpecs.map((spec, idx) => (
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
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable "View More" Details Drawer */}
                  {isExpanded && (
                    <div
                      style={{
                        backgroundColor: "#f8fafc",
                        borderRadius: 6,
                        border: "1px solid #e2e8f0",
                        padding: "0.75rem 0.85rem",
                        marginTop: "0.25rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.45rem",
                        animation: "fadeIn 0.2s ease-in-out",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 800,
                          textTransform: "uppercase",
                          color: "#103b64",
                          borderBottom: "1px solid #cbd5e1",
                          paddingBottom: "0.3rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>Detailed Specifications:</span>
                        <ShieldCheck style={{ width: 13, height: 13, color: "#1e7fd4" }} />
                      </div>

                      {product.moreSpecs.map((item, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "0.75rem",
                            lineHeight: 1.35,
                            borderBottom: idx === product.moreSpecs.length - 1 ? "none" : "1px dashed #e2e8f0",
                            paddingBottom: "0.25rem",
                          }}
                        >
                          <span style={{ color: "#64748b", fontWeight: 600 }}>{item.label}:</span>
                          <span style={{ color: "#0f172a", fontWeight: 700, textAlign: "right", maxWidth: "60%" }}>
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* "View More" Toggle Button */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(product.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.35rem",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "#1e7fd4",
                      backgroundColor: isExpanded ? "#e6f3fd" : "#f1f5f9",
                      padding: "0.45rem 0.85rem",
                      borderRadius: 6,
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      marginTop: "0.2rem",
                    }}
                  >
                    <span>{isExpanded ? "View Less" : "View More Details"}</span>
                    {isExpanded ? (
                      <ChevronUp style={{ width: 14, height: 14 }} />
                    ) : (
                      <ChevronDown style={{ width: 14, height: 14 }} />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
