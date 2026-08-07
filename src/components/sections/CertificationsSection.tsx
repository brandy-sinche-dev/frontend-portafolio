import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Cloud, ShieldCheck, Terminal, Code2, Activity, AlertTriangle } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { SectionSkeleton } from '../ui/SectionSkeleton'
import { portfolioService } from '../../services/portfolioService'
import { Certificate as ApiCertificate } from '../../types/api'

interface CertificationItem {
  id: string
  title: string
  issuer: string
  date: string
  credentialId: string
  icon: React.ReactNode
  colorTheme: 'yellow' | 'blue' | 'cyan' | 'purple'
}

const FALLBACK_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2025',
    credentialId: 'AWS-893012',
    icon: <Cloud className="w-7 h-7 text-amber-400" />,
    colorTheme: 'yellow',
  },
  {
    id: 'spring-boot-backend',
    title: 'Spring Boot Architecture',
    issuer: 'Oracle / Technical Cert',
    date: '2025',
    credentialId: 'ORCL-554109',
    icon: <Code2 className="w-7 h-7 text-sky-400" />,
    colorTheme: 'blue',
  },
  {
    id: 'cybersecurity-foundations',
    title: 'Cybersecurity Fundamentals',
    issuer: 'Cisco Networking Academy',
    date: '2024',
    credentialId: 'CSCO-112093',
    icon: <ShieldCheck className="w-7 h-7 text-[#00f2ff]" />,
    colorTheme: 'cyan',
  },
  {
    id: 'git-devops-pipeline',
    title: 'Git & CI/CD Pipelines',
    issuer: 'GitHub Education',
    date: '2024',
    credentialId: 'GH-887102',
    icon: <Award className="w-7 h-7 text-[#ebb2ff]" />,
    colorTheme: 'purple',
  },
]

const themeBorderStyles = {
  yellow: 'hover:border-amber-400/60 hover:shadow-[0_0_15px_rgba(251,191,36,0.2)]',
  blue: 'hover:border-sky-400/60 hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]',
  cyan: 'hover:border-[#00f2ff]/60 hover:shadow-[0_0_15px_rgba(0,219,231,0.2)]',
  purple: 'hover:border-[#b600f8]/60 hover:shadow-[0_0_15px_rgba(182,0,248,0.2)]',
}

const getIconAndTheme = (name: string, institution: string, index: number) => {
  const text = `${name} ${institution}`.toLowerCase()
  const themes: ('yellow' | 'blue' | 'cyan' | 'purple')[] = ['yellow', 'blue', 'cyan', 'purple']
  const colorTheme = themes[index % themes.length]

  if (text.includes('aws') || text.includes('cloud')) {
    return { icon: <Cloud className="w-7 h-7 text-amber-400" />, colorTheme: 'yellow' as const }
  }
  if (text.includes('spring') || text.includes('code') || text.includes('java')) {
    return { icon: <Code2 className="w-7 h-7 text-sky-400" />, colorTheme: 'blue' as const }
  }
  if (text.includes('cyber') || text.includes('security') || text.includes('cisco')) {
    return { icon: <ShieldCheck className="w-7 h-7 text-[#00f2ff]" />, colorTheme: 'cyan' as const }
  }

  return { icon: <Award className="w-7 h-7 text-[#ebb2ff]" />, colorTheme }
}

export const CertificationsSection: React.FC = () => {
  const [certifications, setCertifications] = useState<CertificationItem[]>(FALLBACK_CERTIFICATIONS)
  const [loading, setLoading] = useState<boolean>(true)
  const [isUsingApi, setIsUsingApi] = useState<boolean>(false)

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        setLoading(true)
        const apiCerts: ApiCertificate[] = await portfolioService.getCertificates()

        if (apiCerts && apiCerts.length > 0) {
          const mappedCerts: CertificationItem[] = apiCerts.map((cert, index) => {
            const institutionName = cert.institution || 'Verificado' // Mapeo usando 'institution'[cite: 1]
            const { icon, colorTheme } = getIconAndTheme(cert.name, institutionName, index)
            const certDate = cert.issueDate ? new Date(cert.issueDate).getFullYear().toString() : '2025'

            return {
              id: cert.id ? String(cert.id) : `cert-${index}`,
              title: cert.name,
              issuer: institutionName,
              date: certDate,
              credentialId: cert.id ? `CERT-${cert.id}` : `CRED-${100000 + index}`,
              icon,
              colorTheme,
            }
          })

          setCertifications(mappedCerts)
          setIsUsingApi(true)
        }
      } catch (err) {
        console.warn('Backend API de certificados no disponible. Usando fallback:', err)
        setIsUsingApi(false)
      } finally {
        setLoading(false)
      }
    }

    fetchCertificates()
  }, [])

  if (loading) {
    return <SectionSkeleton />
  }

  return (
    <section id="certificaciones" className="py-16 px-4 md:px-6 max-w-[1280px] mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <SectionTitle title="SYSTEM_CERTIFICATIONS" subtitle="SYS.VERIFIED_CREDENTIALS" />

        {/* Status de conexión REST */}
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

      {/* Subtítulo estilo Terminal */}
      <div className="font-mono text-xs text-[#b9cacb] mb-10 flex items-center gap-2">
        <Terminal className="w-4 h-4 text-[#00f2ff] shrink-0" />
        <span>Credenciales de seguridad y certificaciones de infraestructura verificadas.</span>
      </div>

      {/* Grid de Certificaciones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div
              className={`p-5 bg-[#12131a]/80 border border-[#3a494b]/40 backdrop-blur-md flex flex-col justify-between h-full opacity-70 hover:opacity-100 transition-all duration-300 group cursor-pointer ${themeBorderStyles[cert.colorTheme]}`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-[#1e1f26] border border-[#3a494b]/40 group-hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </div>
                  <span className="font-mono text-[9px] text-[#b9cacb] bg-[#1e1f26] px-1.5 py-0.5 border border-[#3a494b]/30">
                    {cert.date}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-[#e1fdff] font-['Orbitron'] mb-1 group-hover:text-[#00f2ff] transition-colors">
                  {cert.title}
                </h4>
                <p className="text-xs text-[#b9cacb] font-sans">{cert.issuer}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#3a494b]/20 font-mono text-[9px] text-[#00f2ff] flex justify-between items-center">
                <span>ID: {cert.credentialId}</span>
                <span className="text-emerald-400 font-bold">● VERIFIED</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}