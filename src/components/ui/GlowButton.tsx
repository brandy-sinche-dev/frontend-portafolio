import React from 'react'

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
  children: React.ReactNode
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  const baseStyles =
    'px-8 py-3 font-bold uppercase tracking-wider transition-all duration-300 font-["Orbitron"] text-sm relative overflow-hidden group'

  const variants = {
    primary:
      'bg-[#00f2ff] text-[#006a71] hover:shadow-[0_0_20px_rgba(0,219,231,0.6)] hover:bg-[#74f5ff]',
    ghost:
      'border-2 border-[#00f2ff]/30 text-[#00f2ff] hover:border-[#00f2ff] hover:bg-[#00f2ff]/10 hover:shadow-[0_0_15px_rgba(0,219,231,0.3)]',
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10">{children}</span>
    </button>
  )
}