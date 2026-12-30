"use client";
import { useEffect } from "react";
import Footer from "@/components/layout/Footer";
import AboutSection from "@/components/sections/AboutSection";
import BooksComponent from "@/components/sections/BooksSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ContactSection from "@/components/sections/ContactSection";
import EducationSection from "@/components/sections/Educations";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServicesGrid from "@/components/service/servicesgrid";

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
