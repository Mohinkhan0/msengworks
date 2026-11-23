import React from "react";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import AboutSection from "./components/AboutSection";
import Services from "./components/Services";
import Products from "./components/Products";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#ffffff",
      }}
    >
      {/* 1. Header Navigation */}
      <Header />

      {/* 2. Hero Carousel, About, Services, Products & Contact Form Section */}
      <main style={{ flex: 1 }}>
        <HeroCarousel />
        <AboutSection />
        <Services />
        <Products />
        <ContactSection />
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Fixed Floating WhatsApp Button on Whole Page */}
      <FloatingWhatsApp />
    </div>
  );
}
