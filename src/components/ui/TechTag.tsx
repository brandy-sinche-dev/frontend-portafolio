import React from 'react'

interface TechTagProps {
  label: string
  variant?: 'cyan' | 'purple'
}

export const TechTag: React.FC<TechTagProps> = ({ label, variant = 'cyan' }) => {
  const variants = {
    cyan: 'bg-[#00f2ff]/10 border-[#00f2ff]/40 text-[#00f2ff]',
    purple: 'bg-[#b600f8]/20 border-[#b600f8]/60 text-[#ebb2ff]',
  }

  return (
    <span
      className={`px-2.5 py-1 text-[11px] font-mono border font-semibold tracking-wider ${variants[variant]}`}
    >
      {label}
    </span>
  )
}