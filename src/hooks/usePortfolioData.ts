import { useState, useEffect } from 'react'
import { portfolioService } from '../services/portfolioService'
import { Project, Experience, Technology, Certificate, Education } from '../types/api'

export const usePortfolioData = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [technologies, setTechnologies] = useState<Technology[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [educations, setEducations] = useState<Education[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true)
        const [projData, expData, techData, certData, eduData] = await Promise.all([
          portfolioService.getProjects(),
          portfolioService.getExperiences(),
          portfolioService.getTechnologies(),
          portfolioService.getCertificates(),
          portfolioService.getEducations(),
        ])

        setProjects(projData)
        setExperiences(expData)
        setTechnologies(techData)
        setCertificates(certData)
        setEducations(eduData)
      } catch (err: unknown) {
        console.error('Error al conectar con la API:', err)
        setError('CRITICAL_ERR: API_OFFLINE_OR_CORS_BLOCKED')
      } finally {
        setLoading(false)
      }
    }

    fetchAllData()
  }, [])

  return { projects, experiences, technologies, certificates, educations, loading, error }
}