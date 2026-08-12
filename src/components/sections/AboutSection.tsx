import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Code2, Terminal, Activity, AlertTriangle } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SectionTitle } from '../ui/SectionTitle'
import { GlitchText } from '../ui/GlitchText'
import { TechTag } from '../ui/TechTag'
import { SectionSkeleton } from '../ui/SectionSkeleton'
import { useTiltEffect } from '../../hooks/useTiltEffect'
import { portfolioService } from '../../services/portfolioService'
import { UserProfile, SocialLink } from '../../types/api'

// Estructura de datos técnica local de respaldo (Fallback)
const FALLBACK_ABOUT_DATA = {
  name: 'Brandy Sinche Castellanos',
  role: 'Software Engineer Student',
  location: 'Lima, Peru (Node 01)',
  status: 'ONLINE // OPEN_TO_PROJECTS',
  email: 'brandy.sinche.dev@gmail.com',
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  github: 'https://github.com/brandy-sinche-dev',
  linkedin: 'https://linkedin.com',
  bio: [
    'Estudiante de Ingeniería de Software de 9no ciclo con enfoque en el desarrollo Backend robusto, arquitecturas limpias y sistemas distribuidos.',
    'Apasionado por la optimización de código, el diseño de REST APIs escalables con Spring Boot y la integración con interfaces modernas en React. Experiencia práctica construyendo microservicios, simulando entornos cloud con LocalStack/AWS y optimizando pipelines de CI/CD.',
  ],
  interests: ['SPRING_BOOT', 'CLEAN_ARCHITECTURE', 'GAME_ENGINE_LOGIC', 'CLOUD_AWS', 'DOCKER'],
}

export const AboutSection: React.FC = () => {
  const { ref: tiltRef, handleMouseMove, handleMouseLeave } = useTiltEffect<HTMLDivElement>()

  const [aboutData, setAboutData] = useState(FALLBACK_ABOUT_DATA)
  const [loading, setLoading] = useState<boolean>(true)
  const [isUsingApi, setIsUsingApi] = useState<boolean>(false)

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true)

        // Peticiones paralelas para obtener Perfil y Redes Sociales
        const [profile, socialLinks]: [UserProfile, SocialLink[]] = await Promise.all([
          portfolioService.getProfile(),
          portfolioService.getSocialLinks().catch(() => []),
        ])

        if (profile) {
          // Mapear links sociales desde la API si existen
          const githubLink =
            socialLinks.find((s) => s.platform?.toLowerCase().includes('github'))?.url || FALLBACK_ABOUT_DATA.github
          const linkedinLink =
            socialLinks.find((s) => s.platform?.toLowerCase().includes('linkedin'))?.url || FALLBACK_ABOUT_DATA.linkedin

          // Dividir la biografía por saltos de línea si viene como un solo string
          const bioParagraphs = profile.bio
            ? profile.bio.split('\n').filter((p) => p.trim().length > 0)
            : FALLBACK_ABOUT_DATA.bio

          setAboutData({
            name: profile.name || FALLBACK_ABOUT_DATA.name,
            role: FALLBACK_ABOUT_DATA.role,
            location: FALLBACK_ABOUT_DATA.location,
            status: 'ONLINE // OPEN_TO_PROJECTS',
            email: profile.email || FALLBACK_ABOUT_DATA.email,
            avatarUrl: profile.avatar || FALLBACK_ABOUT_DATA.avatarUrl,
            github: githubLink,
            linkedin: linkedinLink,
            bio: bioParagraphs,
            interests: FALLBACK_ABOUT_DATA.interests,
          })

          setIsUsingApi(true)
        }
      } catch (err) {
        console.warn('Backend API de Perfil no disponible. Usando datos locales de respaldo:', err)
        setIsUsingApi(false)
      } finally {
        setLoading(false)
      }
    }

    fetchProfileData()
  }, [])

  if (loading) {
    return <SectionSkeleton />
  }

  return (
    <section id="sobre-mi" className="py-20 px-4 md:px-6 max-w-[1280px] mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <SectionTitle title="Sobre_mi" subtitle="SYS.BIO_DATA" />

        {/* Indicador de Estado REST */}
        <div className="flex items-center gap-2 font-mono text-xs text-[#00f2ff] bg-[#12131a] px-3 py-1.5 border border-[#3a494b]/40 backdrop-blur-md self-start md:self-auto">
          {isUsingApi ? (
            <>
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>STATUS:</span>
              <span className="text-emerald-400 font-bold tracking-wider">REST_CONNECTED</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>DATA SOURCE:</span>
              <span className="text-amber-400 font-bold tracking-wider">LOCAL_CACHE_MODE</span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Columna Izquierda: Foto de Perfil & Terminal Badge */}
        <motion.div
          className="lg:col-span-4 flex flex-col items-center justify-center"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative w-full max-w-[280px] aspect-square group">
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#00f2ff] z-20" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#00f2ff] z-20" />

            <div className="w-full h-full border border-[#00f2ff]/40 overflow-hidden bg-[#12131a] relative shadow-[0_0_20px_rgba(0,219,231,0.15)] group-hover:border-[#00f2ff] transition-colors duration-500">
              <img
                src={aboutData.avatarUrl}
                alt={aboutData.name}
                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12131a] via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-3 left-3 right-3 font-mono text-[10px] text-[#00f2ff] bg-[#0c0e14]/90 p-2 border border-[#3a494b]/40 backdrop-blur-sm flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Terminal className="w-3 h-3 text-[#00f2ff]" /> ID: ENTITY_904
                </span>
                <span className="text-emerald-400 font-bold">● ACTIVE</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Columna Derecha: Tarjeta 3D Tilt con Bio & Grid de Metadatos */}
        <motion.div
          className="lg:col-span-8"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div
            ref={tiltRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="h-full p-6 sm:p-8 bg-[#12131a]/80 border border-[#3a494b]/40 backdrop-blur-xl rounded-none shadow-[0_0_25px_rgba(0,0,0,0.6)] transition-transform duration-200 ease-out hover:border-[#00f2ff]/50 relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Header de Terminal */}
            <div className="flex items-center justify-between border-b border-[#3a494b]/40 pb-3 mb-6">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#00f2ff]" />
                <span className="font-mono text-xs text-[#00f2ff] tracking-widest font-bold">
                  <GlitchText text="ENTITY_BIO.TXT" />
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#b9cacb]">READ_ONLY // UTF-8</span>
            </div>

            {/* Texto de Biografía */}
            <div className="space-y-4 text-sm sm:text-base text-[#b9cacb] leading-relaxed font-sans mb-8">
              {aboutData.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Grid de Metadatos Técnicos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs border-t border-[#3a494b]/30 pt-6 mb-6">
              <div className="space-y-1">
                <span className="text-[#00f2ff] text-[10px] uppercase block">// NOMBRE_COMPLETO</span>
                <span className="text-[#e1fdff] font-semibold">{aboutData.name}</span>
              </div>

              <div className="space-y-1">
                <span className="text-[#00f2ff] text-[10px] uppercase block">// ESTADO_ACTUAL</span>
                <span className="text-emerald-400 font-semibold">{aboutData.status}</span>
              </div>

              <div className="space-y-1">
                <span className="text-[#00f2ff] text-[10px] uppercase block">// UBICACION_PRINCIPAL</span>
                <span className="text-[#e1fdff] flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#00f2ff]" /> {aboutData.location}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[#00f2ff] text-[10px] uppercase block">// CORREO_CONTACTO</span>
                <a
                  href={`mailto:${aboutData.email}`}
                  className="text-[#e1fdff] hover:text-[#00f2ff] transition-colors flex items-center gap-1 underline underline-offset-4 decoration-[#00f2ff]/40"
                >
                  <Mail className="w-3 h-3 text-[#00f2ff]" /> {aboutData.email}
                </a>
              </div>
            </div>

            {/* Sub-tags de Intereses Técnicos y Social Links */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#3a494b]/20 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {aboutData.interests.map((tag) => (
                  <TechTag key={tag} label={tag} variant="purple" />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={aboutData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-[#1e1f26] border border-[#3a494b]/50 text-[#b9cacb] hover:text-[#00f2ff] hover:border-[#00f2ff] transition-all"
                  aria-label="GitHub Profile"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                <a
                  href={aboutData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-[#1e1f26] border border-[#3a494b]/50 text-[#b9cacb] hover:text-[#00f2ff] hover:border-[#00f2ff] transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}