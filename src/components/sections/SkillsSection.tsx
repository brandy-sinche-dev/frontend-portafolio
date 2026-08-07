import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Server, Layout, Cpu, Terminal as TerminalIcon, Activity, AlertTriangle } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { TerminalLine } from '../ui/TerminalLine'
import { TechTag } from '../ui/TechTag'
import { SectionSkeleton } from '../ui/SectionSkeleton'
import { useTiltEffect } from '../../hooks/useTiltEffect'
import { portfolioService } from '../../services/portfolioService'
import { Technology as ApiTechnology } from '../../types/api'

interface SkillCategory {
  id: string
  title: string
  categoryCode: string
  accentColor: 'cyan' | 'purple'
  icon: React.ReactNode
  skills: { name: string; level: number }[]
  tools: string[]
}

const FALLBACK_SKILLS_DATA: SkillCategory[] = [
  {
    id: 'backend',
    title: 'BACKEND_SYSTEMS',
    categoryCode: 'SYS.CORE.01',
    accentColor: 'cyan',
    icon: <Server className="w-6 h-6 text-[#00f2ff]" />,
    skills: [
      { name: 'Java 17+ / Spring Boot 3', level: 90 },
      { name: 'RESTful API Design & Security', level: 85 },
      { name: 'PostgreSQL & Database Modeling', level: 80 },
      { name: 'Clean Architecture & Microservices', level: 80 },
    ],
    tools: ['JAVA', 'SPRING_BOOT', 'POSTGRESQL', 'JUNIT', 'MAVEN'],
  },
  {
    id: 'frontend',
    title: 'INTERFACE_HUD',
    categoryCode: 'UI.NODE.02',
    accentColor: 'purple',
    icon: <Layout className="w-6 h-6 text-[#ebb2ff]" />,
    skills: [
      { name: 'React 19 & TypeScript', level: 85 },
      { name: 'Tailwind CSS & Cyberpunk Aesthetic', level: 90 },
      { name: 'State Management (Zustand/Context)', level: 80 },
      { name: 'Framer Motion & Interactive UI', level: 75 },
    ],
    tools: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'VITE', 'LUCIDE'],
  },
  {
    id: 'devops',
    title: 'INFRA_PROTOCOL',
    categoryCode: 'DEV.OPS.03',
    accentColor: 'cyan',
    icon: <Cpu className="w-6 h-6 text-[#00f2ff]" />,
    skills: [
      { name: 'Git & GitHub Workflow', level: 88 },
      { name: 'Docker & Containerization', level: 75 },
      { name: 'AWS & LocalStack Emulation', level: 70 },
      { name: 'Linux Terminal & Bash Scripting', level: 80 },
    ],
    tools: ['GIT', 'DOCKER', 'AWS', 'LOCALSTACK', 'LINUX'],
  },
]

const SkillCategoryCard: React.FC<{ category: SkillCategory }> = ({ category }) => {
  const { ref, handleMouseMove, handleMouseLeave } = useTiltEffect<HTMLDivElement>()

  const isCyan = category.accentColor === 'cyan'
  const borderColor = isCyan
    ? 'hover:border-[#00f2ff]/60 hover:shadow-[0_0_20px_rgba(0,219,231,0.2)]'
    : 'hover:border-[#b600f8]/60 hover:shadow-[0_0_20px_rgba(182,0,248,0.2)]'
  const glowBg = isCyan ? 'group-hover:bg-[#00f2ff]/10' : 'group-hover:bg-[#b600f8]/10'

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`p-6 bg-[#12131a]/80 border border-[#3a494b]/40 backdrop-blur-xl transition-all duration-300 ease-out group relative flex flex-col justify-between ${borderColor}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div>
        <div className="flex items-center justify-between border-b border-[#3a494b]/30 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-2 bg-[#1e1f26] border border-[#3a494b]/50 transition-colors duration-300 ${glowBg}`}>
              {category.icon}
            </div>
            <div>
              <span className="font-mono text-[10px] text-[#00f2ff] block tracking-widest">
                // {category.categoryCode}
              </span>
              <h3 className="font-bold text-lg text-[#e1fdff] font-['Orbitron'] tracking-wider">
                {category.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {category.skills.map((skill) => (
            <div key={skill.name} className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <TerminalLine text={skill.name} color="text-[#e1fdff]" />
                <span className="font-mono text-[10px] text-[#00f2ff]">{skill.level}%</span>
              </div>

              <div className="w-full h-1 bg-[#1e1f26] overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 ${
                    isCyan
                      ? 'bg-gradient-to-r from-[#00f2ff] to-[#74f5ff]'
                      : 'bg-gradient-to-r from-[#b600f8] to-[#ebb2ff]'
                  }`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#3a494b]/20 pt-4">
        <span className="block font-mono text-[9px] text-[#b9cacb] uppercase mb-2">
          MODULE_TAGS:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {category.tools.map((tool) => (
            <TechTag
              key={tool}
              label={tool}
              variant={category.accentColor}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export const SkillsSection: React.FC = () => {
  const [categories, setCategories] = useState<SkillCategory[]>(FALLBACK_SKILLS_DATA)
  const [loading, setLoading] = useState<boolean>(true)
  const [isUsingApi, setIsUsingApi] = useState<boolean>(false)

  useEffect(() => {
    const fetchTechnologies = async () => {
      try {
        setLoading(true)
        const techData: ApiTechnology[] = await portfolioService.getTechnologies()

        if (techData && techData.length > 0) {
          // Agrupar dinámicamente por categoría recibida del backend
          const grouped = techData.reduce((acc: Record<string, ApiTechnology[]>, item) => {
            const catKey = (item.category || 'OTHER').toUpperCase()
            if (!acc[catKey]) acc[catKey] = []
            acc[catKey].push(item)
            return acc
          }, {})

          const mappedCategories: SkillCategory[] = Object.entries(grouped).map(([categoryName, items], index) => {
            const isCyan = index % 2 === 0
            const icon = categoryName.includes('BACKEND') ? (
              <Server className="w-6 h-6 text-[#00f2ff]" />
            ) : categoryName.includes('FRONTEND') ? (
              <Layout className="w-6 h-6 text-[#ebb2ff]" />
            ) : (
              <Cpu className="w-6 h-6 text-[#00f2ff]" />
            )

            return {
              id: categoryName.toLowerCase(),
              title: `${categoryName}_SYSTEMS`,
              categoryCode: `SYS.CAT.0${index + 1}`,
              accentColor: isCyan ? 'cyan' : 'purple',
              icon,
              skills: items.map((t) => ({ name: t.name, level: 85 })), // Asignación visual por defecto
              tools: items.map((t) => t.name.toUpperCase().replace(/\s+/g, '_')),
            }
          })

          setCategories(mappedCategories)
          setIsUsingApi(true)
        }
      } catch (err) {
        console.warn('Backend API de tecnologías no disponible. Usando fallback:', err)
        setIsUsingApi(false)
      } finally {
        setLoading(false)
      }
    }

    fetchTechnologies()
  }, [])

  if (loading) {
    return <SectionSkeleton />
  }

  return (
    <section id="skills" className="py-20 px-4 md:px-6 max-w-[1280px] mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <SectionTitle title="SKILL_MATRIX" subtitle="SYSTEM.CAPABILITIES" />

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

      <div className="font-mono text-xs text-[#b9cacb] mb-10 max-w-2xl flex items-center gap-2">
        <TerminalIcon className="w-4 h-4 text-[#00f2ff] shrink-0" />
        <span>Ejecutando diagnóstico de competencias técnicas y módulos de especialización backend/frontend.</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <SkillCategoryCard category={category} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}