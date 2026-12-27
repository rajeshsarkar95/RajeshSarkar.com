import { useEffect } from 'react'
import Head from 'next/head'
import type { NextPage } from 'next'

import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import ContactSection from '@/components/sections/ContactSection'
import EducationSection from '@/components/sections/Educations'
import BooksComponent from '@/components/sections/BooksSection'
import ServicesGrid from '@/components/service/servicesgrid'
import WhatsAppButton from '@/components/WhatsAppButton'


function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('visible')
          entry.target.querySelectorAll<HTMLElement>('[data-width]').forEach((bar) => {
            bar.style.width = bar.dataset.width + '%'
          })
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}
const Home: NextPage = () => {
  useScrollReveal()

  return (
    <>
      <Head>
        <title>Rajesh Sarkar — Full Stack Developer</title>
        <meta
          name="description"
          content="Portfolio of Rajesh Sarkar, a Full Stack Developer building scalable web applications with React, Next.js, Node.js, and MongoDB."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Rajesh Sarkar — Full Stack Developer" />
        <meta property="og:description" content="Explore Rajesh Sarkar's projects, experience, skills, and full-stack development work." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://prorajeshsarkar.vercel.app" />
        <meta name="twitter:card" content="summary" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Rajesh Sarkar",
              url: "https://prorajeshsarkar.vercel.app",
              jobTitle: "Full Stack Developer",
              sameAs: [
                "https://github.com/rajeshsarkar95",
                "https://www.linkedin.com/in/rajesh-sarkar-9777b0302/",
              ],
            }),
          }}
        />
      </Head>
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
        <WhatsAppButton/>
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default Home
