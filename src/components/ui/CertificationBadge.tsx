import React from 'react'
import { Award } from 'lucide-react'

interface CertificationBadgeProps {
  title: string
  issuer: string
  date: string
}

export const CertificationBadge: React.FC<CertificationBadgeProps> = ({
  title,
  issuer,
  date,
}) => {
  return (
    <div className="p-4 bg-[#12131a]/60 border border-[#3a494b]/30 flex items-center gap-3 hover:border-[#00f2ff]/50 hover:bg-[#12131a] transition-all opacity-80 hover:opacity-100">
      <Award className="w-8 h-8 text-[#00f2ff] shrink-0" />
      <div>
        <h5 className="text-xs font-bold text-[#e1fdff] font-['Orbitron']">{title}</h5>
        <p className="text-[10px] font-mono text-[#b9cacb]">
          {issuer} // {date}
        </p>
      </div>
    </div>
  )
}