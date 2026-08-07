import React from 'react'

interface HudPanelProps {
  children: React.ReactNode
  title?: string
  className?: string
}

export const HudPanel: React.FC<HudPanelProps> = ({ children, title, className = '' }) => {
  return (
    <div
      className={`relative p-5 bg-[#12131a]/80 border border-[#3a494b]/40 backdrop-blur-md rounded-sm shadow-[0_0_15px_rgba(0,0,0,0.5)] ${className}`}
    >
      {/* HUD Corner Decorators */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00f2ff]" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#00f2ff]" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#00f2ff]" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00f2ff]" />

      {title && (
        <div className="font-mono text-[10px] text-[#00f2ff] tracking-widest uppercase mb-3 border-b border-[#3a494b]/30 pb-1">
          // SYS_PANEL :: {title}
        </div>
      )}
      {children}
    </div>
  )
}