import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HolographicRings } from '../ui/HolographicRings'
import { GlowButton } from '../ui/GlowButton'
import { TechTag } from '../ui/TechTag'
import { HudPanel } from '../ui/HudPanel'
import { CircuitBackground } from '../effects/CircuitBackground'
import { portfolioService } from '../../services/portfolioService'
import { UserProfile } from '../../types/api'

// Datos locales de respaldo en caso de que la API falle o esté en carga inicial
const FALLBACK_HERO_DATA = {
  name: 'Brandy Sinche Castellanos',
  role: 'SOFTWARE ENGINEER | BACKEND',
  avatarUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBZBiah-tQhIMcM7vlqRLqFpshOz3AJr8xKDw6EX95bTb9YZN7BFYlPeSq9tsA054KFlyuKA18h8zR46p_Mjbajwq-Bse83rBibkUJNsve5dbzcMl-FfsdxYuXoN6tbf6Lk38Zkq1RipX51tq3yhoPY6laT2j-gZC0OCACY_0DTXTTwHnsA2x9CTOhAJaAdYoEY7S3SfbxzHFOtq_y6CLt166oLMeLU51gyFyKjl3Ji4jv_1WXU0M2d',
  bio: 'Especializado en arquitecturas limpias, escalabilidad extrema y sistemas distribuidos. Transformando lógica binaria en soluciones empresariales de alto impacto.',
  location: 'NODE_01_PERU',
}

export const HeroSection: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    const fetchHeroProfile = async () => {
      try {
        const data = await portfolioService.getProfile()
        if (data) {
          setProfile(data)
        }
      } catch (error) {
        console.warn('No se pudo cargar el perfil para HeroSection, usando respaldo local:', error)
      }
    }

    fetchHeroProfile()
  }, [])

  const handleScrollToProjects = () => {
    const section = document.getElementById('proyectos')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Mapeo seguro con la interfaz UserProfile: name, avatar, bio
  const currentAvatar = profile?.avatar || FALLBACK_HERO_DATA.avatarUrl
  const currentBio = profile?.bio || FALLBACK_HERO_DATA.bio

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center pt-24 pb-12 px-4 md:px-6 max-w-[1280px] mx-auto overflow-hidden"
    >
      {/* Fondo de circuito */}
      <CircuitBackground />

      {/* Contenedor de Imagen / Holograma - Arriba en Mobile, Derecha en Desktop */}
      <motion.div
        className="w-full lg:w-1/2 relative flex justify-center items-center order-1 lg:order-2 mb-12 lg:mb-0 z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Anillos Holográficos orbitantes */}
        <HolographicRings />

        {/* Glow tras la imagen */}
        <div className="absolute w-[220px] h-[220px] lg:w-[320px] lg:h-[320px] bg-[#00f2ff]/10 blur-[80px] rounded-full pointer-events-none" />

        {/* Retrato del Desarrollador */}
        <div className="relative z-10 w-full max-w-[220px] sm:max-w-[280px] lg:max-w-md aspect-square rounded-2xl overflow-hidden border-2 border-[#00f2ff]/60 shadow-[0_0_25px_rgba(0,219,231,0.3)] animate-pulse">
          <img
            src={currentAvatar}
            alt={profile?.name || 'Software Engineer Portrait'}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
          />
        </div>
      </motion.div>

      {/* Contenido de Texto */}
      <motion.div
        className="w-full lg:w-1/2 z-10 space-y-6 lg:space-y-8 order-2 lg:order-1 text-center lg:text-left"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      >
        <div className="space-y-2">
          <p className="font-mono text-[10px] sm:text-xs text-[#00f2ff] tracking-widest uppercase opacity-80">
            // SYSTEM.IDENTITY.ROLE
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-[#e1fdff] leading-tight tracking-wider font-['Orbitron']">
            SOFTWARE<br className="hidden sm:block" />ENGINEER{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#b600f8] block sm:inline">
              | BACKEND
            </span>
          </h1>
        </div>

        <p className="font-sans text-sm sm:text-base lg:text-lg text-[#b9cacb] max-w-lg mx-auto lg:mx-0 leading-relaxed lg:border-l-4 border-[#00f2ff] lg:pl-6">
          {currentBio}
        </p>

        {/* Botones de Acción */}
        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
          <GlowButton variant="primary">
            DESCARGAR_CV.EXE
          </GlowButton>
          <GlowButton variant="ghost" onClick={handleScrollToProjects}>
            VER_PROYECTOS
          </GlowButton>
        </div>

        {/* Panel HUD de Indicadores */}
        <HudPanel title="SYSTEM_STATUS" className="max-w-md mx-auto lg:mx-0 mt-6">
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="border-r border-[#3a494b]/30 pr-2">
              <span className="block font-mono text-[9px] text-[#b9cacb]">LEVEL</span>
              <span className="text-sm sm:text-base text-[#e1fdff] font-bold font-['Orbitron']">
                10TH_CYCLE_DEV
              </span>
            </div>

            <div>
              <span className="block font-mono text-[9px] text-[#b9cacb]">LOCATION</span>
              <span className="text-sm sm:text-base text-[#e1fdff] font-bold font-['Orbitron']">
                Lima,Peru
              </span>
            </div>

            <div className="col-span-2 pt-2 border-t border-[#3a494b]/20">
              <span className="block font-mono text-[9px] text-[#b9cacb] mb-1.5">CORE_STACK</span>
              <div className="flex flex-wrap gap-1.5">
                <TechTag label="SPRING_BOOT" variant="purple" />
                <TechTag label="NestJs" variant="purple" />
                <TechTag label="REACT" variant="cyan" />
                <TechTag label="AWS" variant="purple" />
              </div>
            </div>
          </div>
        </HudPanel>
      </motion.div>
    </section>
  )
}