// src/App.tsx
import { Suspense, lazy } from 'react'
import { MainLayout } from './components/layout/MainLayout'
import { HeroSection } from './components/sections/HeroSection'
import { SectionSkeleton } from './components/ui/SectionSkeleton'
import { SectionErrorBoundary } from './components/ui/SectionErrorBoundary'
import { Footer } from './components/layout/Footer'

// Carga diferida de secciones
const AboutSection = lazy(() => import('./components/sections/AboutSection').then(m => ({ default: m.AboutSection })))
const SkillsSection = lazy(() => import('./components/sections/SkillsSection').then(m => ({ default: m.SkillsSection })))
const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection').then(m => ({ default: m.ProjectsSection })))
const ExperienceSection = lazy(() => import('./components/sections/ExperienceSection').then(m => ({ default: m.ExperienceSection })))
const CertificationsSection = lazy(() => import('./components/sections/CertificationsSection').then(m => ({ default: m.CertificationsSection })))
const ContactSection = lazy(() => import('./components/sections/ContactSection').then(m => ({ default: m.ContactSection })))

function App() {
  return (
    <MainLayout>
      <SectionErrorBoundary sectionName="HERO">
        <HeroSection />
      </SectionErrorBoundary>

      <Suspense fallback={<SectionSkeleton />}>
        <SectionErrorBoundary sectionName="ABOUT">
          <AboutSection />
        </SectionErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <SectionErrorBoundary sectionName="SKILLS">
          <SkillsSection />
        </SectionErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <SectionErrorBoundary sectionName="PROJECTS">
          <ProjectsSection />
        </SectionErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <SectionErrorBoundary sectionName="EXPERIENCE">
          <ExperienceSection />
        </SectionErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <SectionErrorBoundary sectionName="CERTIFICATIONS">
          <CertificationsSection />
        </SectionErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <SectionErrorBoundary sectionName="CONTACT">
          <ContactSection />
        </SectionErrorBoundary>
      </Suspense>

      <Footer />
    </MainLayout>
  )
}

export default App