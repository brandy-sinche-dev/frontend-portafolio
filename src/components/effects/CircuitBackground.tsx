import React from 'react'

export const CircuitBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-15 z-0 overflow-hidden">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circuit-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M10 10 h 60 v 60 h -60 Z M30 10 v 20 M50 70 v -20 M10 40 h 20 M70 40 h -20"
              fill="none"
              stroke="#00f2ff"
              strokeWidth="0.8"
            />
            <circle cx="30" cy="30" r="2" fill="#00f2ff" />
            <circle cx="50" cy="50" r="2" fill="#b600f8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
      </svg>
    </div>
  )
}