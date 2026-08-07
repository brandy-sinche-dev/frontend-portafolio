import React, { useEffect, useState } from 'react'
import { motion, Variants } from 'framer-motion'
import { Briefcase, Terminal, GraduationCap, Activity, AlertTriangle } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { ExperienceItem } from '../ui/ExperienceItem'
import { SectionSkeleton } from '../ui/SectionSkeleton'
import { portfolioService } from '../../services/portfolioService'
import { Experience as ApiExperience, Education as ApiEducation } from '../../types/api'

interface ExperienceNode {
  id: string
  role: string
  company: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
  icon: React.ReactNode
}

// Fallback por si la API no responde
const FALLBACK_EXPERIENCE_DATA: ExperienceNode[] = [
  {
    id: 'backend-dev-intern',
    role: 'Software Engineering / Intern',
    company: 'Proyectos & Soluciones TI',
    period: '2025 - PRESENT',
    description:
      'Desarrollo de APIs RESTful con Java Spring Boot y PostgreSQL. Optimización de consultas SQL y colaboración en la migración de arquitecturas monolíticas a microservicios.',
    achievements: [
      'Diseño e implementación de módulos de autenticación JWT',
      'Integración de pruebas unitarias y de integración con JUnit y Mockito',
      'Documentación interactiva de endpoints utilizando Swagger / OpenApi 3',
    ],
    technologies: ['JAVA', 'SPRING_BOOT', 'POSTGRESQL', 'GIT', 'SWAGGER'],
    icon: <Briefcase className="w-4 h-4 text-[#00f2ff]" />,
  },
  {
    id: 'academic-formation',
    role: 'Ingeniería de Software (9no Ciclo)',
    company: 'Universidad Tecnológica del Perú',
    period: '2022 - PRESENT',
    description:
      'Especialización en desarrollo de software, arquitectura de sistemas, bases de datos relacionales/no relacionales y metodologías ágiles (Scrum/Kanban).',
    achievements: [
      'Proyectos destacados en arquitectura limpia y patrones de diseño',
      'Simulación de entornos Cloud AWS localmente utilizando LocalStack y Docker',
      'Construcción de portafolio y perfiles de alto rendimiento para el sector TI',
    ],
    technologies: ['CLEAN_ARCH', 'SCRUM', 'AWS', 'DOCKER', 'JAVA'],
    icon: <GraduationCap className="w-4 h-4 text-[#b600f8]" />,
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

// Helper para formatear periodos
const formatPeriod = (startDate?: string, endDate?: string, current?: boolean) => {
  if (!startDate) return 'PRESENT'
  const startYear = new Date(startDate).getFullYear()
  if (current || !endDate) return `${startYear} - PRESENT`
  const endYear = new Date(endDate).getFullYear()
  return `${startYear} - ${endYear}`
}

export const ExperienceSection: React.FC = () => {
  const [timelineData, setTimelineData] = useState<ExperienceNode[]>(FALLBACK_EXPERIENCE_DATA)
  const [loading, setLoading] = useState<boolean>(true)
  const [isUsingApi, setIsUsingApi] = useState<boolean>(false)

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        setLoading(true)
        const [expData, eduData] = await Promise.all([
          portfolioService.getExperiences().catch(() => []),
          portfolioService.getEducations().catch(() => []),
        ])

        const mappedExperiences: ExperienceNode[] = expData.map((exp: ApiExperience) => ({
          id: exp.id,
          role: exp.position,
          company: exp.company,
          period: formatPeriod(exp.startDate, exp.endDate, exp.current),
          description: exp.description || '',
          achievements: exp.description
            ? exp.description.split('. ').filter(Boolean)
            : [],
          technologies: ['SPRING_BOOT', 'JAVA', 'POSTGRESQL'],
          icon: <Briefcase className="w-4 h-4 text-[#00f2ff]" />,
        }))

        const mappedEducations: ExperienceNode[] = eduData.map((edu: ApiEducation) => ({
          id: edu.id,
          role: edu.degree,
          company: edu.institution,
          period: formatPeriod(edu.startDate, edu.endDate, false),
          description: edu.description || '',
          achievements: [
            'Patrones de diseño y arquitectura limpia',
            'Desarrollo de software y gestión de bases de datos',
          ],
          technologies: ['SOFTWARE_ENG', 'DATABASES', 'ARCHITECTURE'],
          icon: <GraduationCap className="w-4 h-4 text-[#b600f8]" />,
        }))

        const combined = [...mappedExperiences, ...mappedEducations]

        if (combined.length > 0) {
          setTimelineData(combined)
          setIsUsingApi(true)
        }
      } catch (err) {
        console.warn('Backend API no disponible. Usando fallback:', err)
        setIsUsingApi(false)
      } finally {
        setLoading(false)
      }
    }

    fetchTimeline()
  }, [])

  if (loading) {
    return <SectionSkeleton />
  }

  return (
    <section id="experiencia" className="py-20 px-4 md:px-6 max-w-[1280px] mx-auto relative z-10">
      {/* Header con Titulo y Estado REST */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <SectionTitle title="EXPERIENCE_TIMELINE" subtitle="SYS.CAREER_LOGS" />

        <div className="flex items-center gap-2 font-mono text-xs text-[#00f2ff] bg-[#12131a] px-3 py-1.5 border border-[#3a494b]/40 backdrop-blur-md self-start md:self-auto">
          {isUsingApi ? (
            <>
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>API STATUS:</span>
              <span className="text-emerald-400 font-bold tracking-wider">REST_ONLINE</span>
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

      <div className="font-mono text-xs text-[#b9cacb] mb-12 flex items-center gap-2 justify-center lg:justify-start">
        <Terminal className="w-4 h-4 text-[#00f2ff] shrink-0" />
        <span>Historial de nodos profesionales y trayectoria académica registrada.</span>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#00f2ff]/60 to-transparent -translate-x-1/2 pointer-events-none" />

        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative flex flex-col lg:flex-row items-start lg:items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Nodo Central con Icono */}
                <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-9 h-9 bg-[#12131a] border-2 border-[#00f2ff] rounded-none shadow-[0_0_15px_rgba(0,219,231,0.4)]">
                  {item.icon}
                </div>

                {/* Card de Contenido usando ExperienceItem */}
                <div className="pl-12 lg:pl-0 w-full lg:w-1/2 lg:px-8">
                  <ExperienceItem
                    role={item.role}
                    company={item.company}
                    period={item.period}
                    description={item.description}
                    achievements={item.achievements}
                    skills={item.technologies}
                    variant={isEven ? 'cyan' : 'purple'}
                  />
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}