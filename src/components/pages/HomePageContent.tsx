"use client";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import Footer from "@/components/layout/Footer";
import AboutSection from "@/components/sections/AboutSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ServicesGrid from "@/components/service/servicesgrid";

const BooksComponent = dynamic(() => import("@/components/sections/BooksSection"), { ssr: true });
const CertificationsSection = dynamic(() => import("@/components/sections/CertificationsSection"), { ssr: true });
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"), { ssr: true });
const EducationSection = dynamic(() => import("@/components/sections/Educations"), { ssr: true });
const ExperienceSection = dynamic(() => import("@/components/sections/ExperienceSection"), { ssr: true });
const WhatsAppButton = dynamic(() => import("@/components/WhatsAppButton"), { ssr: false });

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          entry.target.querySelectorAll<HTMLElement>("[data-width]").forEach((bar) => {
            bar.style.width = `${bar.dataset.width}%`;
          });
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function HomePageContent() {
  useScrollReveal();

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <main id="main-content" role="main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesGrid />
        <ProjectsSection />
        <BooksComponent />
        <ExperienceSection />
        <EducationSection />
        <WhatsAppButton />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
