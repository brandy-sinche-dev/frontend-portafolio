import React from 'react'

export const ScanlineOverlay: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[100] opacity-[0.08]"
      style={{
        background: `
          linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
          linear-gradient(90deg, rgba(255, 0, 0, 0.04), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.04))
        `,
        backgroundSize: '100% 4px, 3px 100%'
      }}
    />
  )
}