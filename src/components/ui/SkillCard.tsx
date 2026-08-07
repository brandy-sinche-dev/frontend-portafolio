import React from 'react'
import { useTiltEffect } from '../../hooks/useTiltEffect'

interface SkillCardProps {
  title: string
  level: number // 1 to 100
  icon?: React.ReactNode
  category: string
}

export const SkillCard: React.FC<SkillCardProps> = ({ title, level, icon, category }) => {
  const { ref, handleMouseMove, handleMouseLeave } = useTiltEffect<HTMLDivElement>()

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="p-4 bg-[#1e1f26]/40 border border-[#3a494b]/30 backdrop-blur-sm rounded-none transition-transform duration-200 ease-out hover:border-[#00f2ff]/60 hover:shadow-[0_0_15px_rgba(0,219,231,0.15)]"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {icon && <span className="text-[#00f2ff]">{icon}</span>}
          <span className="font-bold text-[#e1fdff] font-['Orbitron'] text-sm">{title}</span>
        </div>
        <span className="font-mono text-xs text-[#00f2ff]">{level}%</span>
      </div>

      <div className="w-full bg-[#12131a] h-1.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-[#00f2ff] to-[#b600f8] h-full transition-all duration-500"
          style={{ width: `${level}%` }}
        />
      </div>

      <span className="block text-[10px] font-mono text-[#b9cacb] mt-2 text-right uppercase">
        {category}
      </span>
    </div>
  )
}