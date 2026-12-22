import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { COMPANY_CONFIG } from "../data/companyData";

export const metadata = {
  title: `Blog & Engineering Insights | ${COMPANY_CONFIG.shortName}`,
  description: `Read technical guides, maintenance tips, and industry insights on needle loom machines, lathe machine job work, precision turning, and tool & die manufacturing from ${COMPANY_CONFIG.name} in Modinagar, Ghaziabad, UP.`,
  keywords: [
    "MS Engineering Works blog",
    "Needle Loom Machine guide",
    "Lathe Machine Work tips",
    "Precision turning job work Modinagar",
    "Tool and Die steel selection",
    "Industrial machinery maintenance India",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Blog & Engineering Insights | ${COMPANY_CONFIG.name}`,
    description:
      "Practical guides on needle loom machinery, precision lathe turning, shaft manufacturing, and industrial die making.",
    url: `${COMPANY_CONFIG.canonicalUrl}/blog`,
    siteName: COMPANY_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Blog & Engineering Insights | ${COMPANY_CONFIG.name}`,
    description:
      "Technical guides on needle loom machines, lathe job work, and tool & die manufacturing.",
  },
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${COMPANY_CONFIG.canonicalUrl}/blog#blog`,
      url: `${COMPANY_CONFIG.canonicalUrl}/blog`,
      name: `Engineering & Manufacturing Blog | ${COMPANY_CONFIG.name}`,
      description:
        "Technical articles and workshop guides on needle loom machinery, lathe machine work, and tool & die manufacturing.",
      publisher: {
        "@type": "Organization",
        name: COMPANY_CONFIG.name,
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
          name: "Blog",
          item: `${COMPANY_CONFIG.canonicalUrl}/blog`,
        },
      ],
    },
  ],
};

const BLOG_POSTS = [
  {
    id: "needle-loom-guide",
    category: "Textile Machinery",
    date: "December 2026",
    readTime: "4 min read",
    title: "How to Choose the Right High-Speed Needle Loom Machine for Elastic & Webbing",
    excerpt:
      "Compare 2-Head, 4-Head, and 12-Head narrow fabric needle looms based on tape width, RPM speed, heald frame count, and daily production output.",
    imageUrl: "/img/loom.png",
    imageAlt: "High-speed narrow fabric needle loom machine",
    href: "/needle-loom-machine-manufacturer",
  },
  {
    id: "lathe-turning-tolerances",
    category: "Machining & Kharad",
    date: "December 2026",
    readTime: "5 min read",
    title: "Precision Lathe Machine Work: Tolerances, Materials & Shaft Turning Guide",
    excerpt:
      "Understanding ±0.01 mm turning tolerances, choosing between EN8, EN19, EN31, and SS304 steel grades, and ensuring concentricity in industrial shafts.",
    imageUrl: "/img/kharad.jpg",
    imageAlt: "Precision lathe machine turning a steel shaft",
    href: "/lathe-machine-job-work",
  },
  {
    id: "die-steel-selection",
    category: "Tool & Die Making",
    date: "November 2026",
    readTime: "3 min read",
    title: "D2 vs HCHCr Tool Steel: Selecting the Best Material for Stamping & Blanking Dies",
    excerpt:
      "Learn how heat treatment (58–62 HRC), surface grinding, and proper die clearance extend tool life and eliminate burrs in sheet metal stamping.",
    imageUrl: "/img/die.jpg",
    imageAlt: "Custom industrial stamping and blanking die",
    href: "/contact",
  },
  {
    id: "needle-loom-spare-parts-guide",
    category: "Spare Parts",
    date: "November 2026",
    readTime: "4 min read",
    title: "Genuine Needle Loom Spare Parts: Extending Machine Life & Reducing Breakage",
    excerpt:
      "Why hardened alloy steel pattern chains, hard-chrome weft needles, and balanced shed cams matter for 24/7 narrow fabric weaving.",
    imageUrl: "/img/loom-parts.jpg",
    imageAlt: "Precision needle loom spare parts and pattern chains",
    href: "/needle-loom-machine-manufacturer",
  },
  {
    id: "welding-fabrication-frames",
    category: "Heavy Fabrication",
    date: "October 2026",
    readTime: "4 min read",
    title: "Structural MIG/TIG Welding & Fabrication for Vibration-Free Machine Frames",
    excerpt:
      "How stress-relieved weldments, precision base plates, and heavy structural frames improve stability in industrial machinery.",
    imageUrl: "/img/welding-fabrication.jpg",
    imageAlt: "Industrial MIG and TIG welding fabrication",
    href: "/contact",
  },
  {
    id: "custom-shaft-manufacturing-india",
    category: "Shaft Turning",
    date: "October 2026",
    readTime: "5 min read",
    title: "Custom Shaft Manufacturing: From Raw Material Selection to Final Grinding",
    excerpt:
      "A step-by-step look at rough turning, heat treatment, keyway slotting, and cylindrical grinding for industrial drive shafts and rollers.",
    imageUrl: "/img/loom.jpg",
    imageAlt: "Custom machined industrial shafts and needle loom components",
    href: "/lathe-machine-job-work",
  },
];

export default function BlogPage() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <Header />

      <main style={{ flex: 1 }}>
        {/* Page Header */}
        <section
          style={{
            background: "linear-gradient(135deg, #0b1f36 0%, #103b64 60%, #164673 100%)",
            color: "#ffffff",
            padding: "3.75rem clamp(2rem, 6vw, 5rem)",
            borderBottom: "3px solid #1e7fd4",
          }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <nav
              aria-label="Breadcrumb"
              style={{
                fontSize: "0.8rem",
                color: "#94a3b8",
                marginBottom: "1rem",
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
                Blog
              </span>
            </nav>

            <span
              style={{
                display: "inline-block",
                backgroundColor: "rgba(56, 168, 245, 0.15)",
                color: "#38a8f5",
                border: "1px solid rgba(56, 168, 245, 0.35)",
                fontSize: "0.72rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                padding: "0.28rem 0.75rem",
                borderRadius: 9999,
                marginBottom: "0.85rem",
              }}
            >
              Knowledge Base &amp; Workshop Guides
            </span>

            <h1
              style={{
                fontSize: "clamp(1.95rem, 3.8vw, 2.75rem)",
                fontWeight: 900,
                margin: "0 0 0.75rem 0",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Engineering &amp; Manufacturing <span style={{ color: "#38a8f5" }}>Blog</span>
            </h1>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1rem",
                maxWidth: 680,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Technical insights, workshop guides, and practical tips on lathe machining, narrow
              fabric needle looms, spare parts maintenance, and custom tool &amp; die making.
            </p>
          </div>
        </section>

        {/* Featured Article */}
        <section style={{ padding: "3.5rem clamp(2rem, 6vw, 5rem) 1.5rem clamp(2rem, 6vw, 5rem)" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <article
              style={{
                backgroundColor: "#ffffff",
                borderRadius: 12,
                border: "1px solid #cbdceb",
                overflow: "hidden",
                boxShadow: "0 10px 28px rgba(16, 59, 100, 0.08)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              }}
            >
              <div
                style={{
                  position: "relative",
                  minHeight: 280,
                  backgroundColor: "#0b1f36",
                }}
              >
                <Image
                  src="/img/drilling-grinding.jpg"
                  alt="Precision machining and surface grinding workshop at MS Engineering Works"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                  priority
                />
                <span
                  style={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    backgroundColor: "#103b64",
                    color: "#38a8f5",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    padding: "0.3rem 0.7rem",
                    borderRadius: 4,
                    border: "1px solid rgba(56, 168, 245, 0.35)",
                  }}
                >
                  Featured Guide
                </span>
              </div>

              <div
                style={{
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "0.85rem",
                }}
              >
                <div style={{ fontSize: "0.78rem", color: "#64748b", fontWeight: 600 }}>
                  Workshop Standards &bull; 6 min read
                </div>
                <h2
                  style={{
                    fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)",
                    fontWeight: 900,
                    color: "#0b1f36",
                    margin: 0,
                    lineHeight: 1.25,
                  }}
                >
                  Preventive Maintenance Checklist for High-Speed Needle Looms &amp; Lathe Spindles
                </h2>
                <p style={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.6, margin: 0 }}>
                  Routine lubrication, pattern chain tensioning, and timely bearing replacement can
                  reduce unplanned factory downtime by over 40%. Learn the exact inspection steps
                  followed at our Modinagar workshop.
                </p>
                <div style={{ paddingTop: "0.4rem" }}>
                  <Link
                    href="/contact"
                    style={{
                      display: "inline-block",
                      backgroundColor: "#103b64",
                      color: "#ffffff",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      padding: "0.65rem 1.25rem",
                      borderRadius: 6,
                      textDecoration: "none",
                    }}
                  >
                    Consult Our Workshop Team &rarr;
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section style={{ padding: "2rem clamp(2rem, 6vw, 5rem) 4.5rem clamp(2rem, 6vw, 5rem)" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2
              style={{
                color: "#0b1f36",
                fontSize: "clamp(1.4rem, 2.5vw, 1.85rem)",
                fontWeight: 900,
                margin: "0 0 1.5rem 0",
              }}
            >
              Latest Technical Articles
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  className="blog-card"
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: 12,
                    border: "1px solid #cbdceb",
                    overflow: "hidden",
                    boxShadow: "0 4px 16px rgba(16, 59, 100, 0.06)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      height: 185,
                      width: "100%",
                      backgroundColor: "#0b1f36",
                    }}
                  >
                    <Image
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: "cover" }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        backgroundColor: "rgba(11, 31, 54, 0.9)",
                        color: "#38a8f5",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        padding: "0.22rem 0.55rem",
                        borderRadius: 4,
                      }}
                    >
                      {post.category}
                    </span>
                  </div>

                  <div
                    style={{
                      padding: "1.25rem",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      gap: "0.6rem",
                    }}
                  >
                    <div style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 600 }}>
                      {post.date} &bull; {post.readTime}
                    </div>
                    <h3
                      style={{
                        fontSize: "1.08rem",
                        fontWeight: 800,
                        color: "#0b1f36",
                        margin: 0,
                        lineHeight: 1.35,
                      }}
                    >
                      {post.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.84rem",
                        color: "#475569",
                        lineHeight: 1.55,
                        margin: 0,
                        flex: 1,
                      }}
                    >
                      {post.excerpt}
                    </p>
                  </div>
                </article>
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
