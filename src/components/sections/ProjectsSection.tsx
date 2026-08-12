import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Terminal, Activity, AlertTriangle } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { ProjectCard } from '../ui/ProjectCard'
import { SectionSkeleton } from '../ui/SectionSkeleton'
import { portfolioService } from '../../services/portfolioService'
import { Project as ApiProject } from '../../types/api'

interface ProjectItem {
  id: string
  title: string
  description: string
  image: string
  status: 'completed' | 'in_development' | 'archived'
  tags: string[]
  githubUrl: string
  liveUrl: string
}

// Mocks de fallback si la API no está disponible
const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-backend',
    title: 'E-Commerce Microservices API',
    description:
      'Backend de comercio electrónico escalable desarrollado con Spring Boot Java, persistencia PostgreSQL, caché en Redis y arquitectura orientada a eventos. Incluye autenticación JWT y emulación Cloud.',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    status: 'completed',
    tags: ['JAVA', 'SPRING_BOOT', 'POSTGRESQL', 'DOCKER', 'REST_API'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'cyberpunk-portfolio',
    title: 'Neural Architect Portfolio HUD',
    description:
      'Interfaz web interactiva con estética Cyberpunk desarrollada con React 19, TypeScript, Tailwind CSS, animaciones Framer Motion y componentes de terminal renderizados en Canvas.',
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    status: 'completed',
    tags: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'FRAMER_MOTION'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'game-collision-engine',
    title: 'Physics & Collision Module',
    description:
      'Módulo matemático de física de colisiones e iteración de vectores en tiempo real diseñado para motores de videojuegos con lógica de precisión espacial.',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    status: 'in_development',
    tags: ['UNITY', 'GODOT', 'C#', 'MATH_PHYSICS'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'cloud-localstack-emulator',
    title: 'Local Cloud Deployment Pipeline',
    description:
      'Entorno de despliegue local que simula servicios de AWS (S3, SQS, DynamoDB) utilizando LocalStack y Docker Compose para pruebas de integración de microservicios.',
    image:
      'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1200&q=80',
    status: 'completed',
    tags: ['AWS', 'LOCALSTACK', 'DOCKER', 'BASH'],
    githubUrl: '#',
    liveUrl: '#',
  },
]

export const ProjectsSection: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_PROJECTS)
  const [loading, setLoading] = useState<boolean>(true)
  const [isUsingApi, setIsUsingApi] = useState<boolean>(false)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true)
        const apiData = await portfolioService.getProjects()

        if (apiData && apiData.length > 0) {
          // Mapeo desde el DTO de OpenAPI a la estructura visual del componente
          const mappedProjects: ProjectItem[] = apiData.map((item: ApiProject) => {
            let statusMapped: 'completed' | 'in_development' | 'archived' = 'completed'
            if (item.status?.toLowerCase().includes('dev') || item.status?.toLowerCase().includes('progress')) {
              statusMapped = 'in_development'
            } else if (item.status?.toLowerCase().includes('archived')) {
              statusMapped = 'archived'
            }

            return {
              id: item.id,
              title: item.title,
              description: item.description,
              image:
                item.imageUrl ||
                'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
              status: statusMapped,
              tags: item.technologies ? item.technologies.map((t) => t.name.toUpperCase()) : ['JAVA', 'SPRING_BOOT'],
              githubUrl: item.githubUrl || '#',
              liveUrl: item.demoUrl || '#',
            }
          })

          setProjects(mappedProjects)
          setIsUsingApi(true)
        }
      } catch (error) {
        console.warn('Backend API no disponible. Utilizando datos estáticos de reserva:', error)
        setIsUsingApi(false)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) {
    return <SectionSkeleton />
  }

  return (
    <section id="proyectos" className="py-20 px-4 md:px-6 max-w-[1280px] mx-auto relative z-10">
      {/* Header con Titulo y Status Pulsante */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <SectionTitle title="PROYECTOS-DESARROLLADOS" subtitle="SYS.PORTFOLIO_NODES" />

        <div className="flex items-center gap-2 font-mono text-xs text-[#00f2ff] bg-[#12131a] px-3 py-1.5 border border-[#3a494b]/40 backdrop-blur-md self-start md:self-auto mb-12 lg:mb-0">
          {isUsingApi ? (
            <>
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>LIVE API CONNECTED:</span>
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

      {/* Subtítulo decorativo estilo Terminal */}
      <div className="font-mono text-xs text-[#b9cacb] mb-10 flex items-center gap-2">
        <Terminal className="w-4 h-4 text-[#00f2ff] shrink-0" />
        <span>
          {isUsingApi
            ? 'Instancias obtenidas dinámicamente desde el backend PostgreSQL.'
            : 'Instancias de software desplegadas y repositorios de código fuente activos.'}
        </span>
      </div>

      {/* Grid de Proyectos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              image={project.image}
              status={project.status}
              tags={project.tags}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}