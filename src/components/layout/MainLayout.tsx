import React from 'react'
import { NavbarProvider } from '../../contexts/NavbarContext'
import { ScanlineOverlay } from '../effects/ScanlineOverlay'
import { ParticleCanvas } from '../effects/ParticleCanvas'
import { Navbar } from './Navbar'
import { MobileDrawer } from './MobileDrawer'
import { Footer } from './Footer'

interface MainLayoutProps {
  children: React.ReactNode
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <NavbarProvider>
      <div className="relative min-h-screen bg-[#050505] text-[#e2e1eb] overflow-x-hidden selection:bg-[#00f2ff] selection:text-[#006a71]">
        {/* Visual FX */}
        <ScanlineOverlay />
        <ParticleCanvas />

        {/* Navigation */}
        <Navbar />
        <MobileDrawer />

        {/* Content */}
        <main className="relative z-10">{children}</main>

        {/* Footer */}
        <Footer />
      </div>
    </NavbarProvider>
  )
}