import React from 'react'

interface SectionTitleProps {
  title: string
  subtitle?: string
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12 text-center lg:text-left">
      {subtitle && (
        <p className="font-mono text-xs text-[#00f2ff] uppercase tracking-widest mb-1">
          // {subtitle}
        </p>
      )}
      <h2
        className="text-3xl md:text-4xl font-extrabold text-[#e1fdff] tracking-wider relative inline-block font-['Orbitron']"
      >
        {title}
        <span className="block h-[2px] w-full bg-gradient-to-r from-[#00f2ff] via-[#b600f8] to-transparent mt-2 origin-left scale-x-100 transition-transform duration-500" />
      </h2>
    </div>
  )
}