import React from 'react'
import { TechTag } from './TechTag'

export interface ExperienceItemProps {
  role: string
  company: string
  period: string
  description: string
  achievements?: string[]
  skills: string[]
  variant?: 'cyan' | 'purple'
}

export const ExperienceItem: React.FC<ExperienceItemProps> = ({
  role,
  company,
  period,
  description,
  achievements = [],
  skills = [],
  variant = 'cyan',
}) => {
  return (
    <div className="p-6 bg-[#12131a]/80 border border-[#3a494b]/40 backdrop-blur-xl rounded-none shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:border-[#00f2ff]/60 transition-all duration-300 group">
      {/* Header de Card */}
      <div className="flex flex-wrap justify-between items-start gap-2 border-b border-[#3a494b]/30 pb-3 mb-4">
        <div>
          <span className="font-mono text-[10px] text-[#00f2ff] tracking-widest block uppercase">
            // {company}
          </span>
          <h3 className="font-bold text-lg text-[#e1fdff] font-['Orbitron'] group-hover:text-[#00f2ff] transition-colors">
            {role}
          </h3>
        </div>
        <span className="font-mono text-[10px] text-[#ebb2ff] bg-[#b600f8]/20 px-2 py-0.5 border border-[#b600f8]/50">
          {period}
        </span>
      </div>

      {/* Descripción */}
      {description && (
        <p className="text-xs text-[#b9cacb] leading-relaxed mb-4">
          {description}
        </p>
      )}

      {/* Logros / Puntos clave */}
      {achievements.length > 0 && (
        <ul className="space-y-1.5 mb-6 font-mono text-xs">
          {achievements.map((achievement, i) => (
            <li key={i} className="flex items-start gap-2 text-[#b9cacb]">
              <span className="text-[#00f2ff] select-none">&gt;</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Tags de Tecnologías */}
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#3a494b]/20">
          {skills.map((tech) => (
            <TechTag key={tech} label={tech} variant={variant} />
          ))}
        </div>
      )}
    </div>
  )
}