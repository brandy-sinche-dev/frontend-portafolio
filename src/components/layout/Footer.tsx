import React from 'react'

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-12 px-4 flex flex-col items-center gap-8 border-t border-[#3a494b]/20 bg-[#0c0e14] text-center">
      <div className="font-mono text-xs sm:text-sm text-[#e1fdff] font-bold tracking-tight">
        © 2026 SYSTEM_CORE // ALL RIGHTS RESERVED
      </div>

      <div className="flex flex-wrap justify-center gap-6 lg:gap-8 font-mono text-[10px] sm:text-xs">
        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-[#b9cacb] hover:text-[#f8d8ff] transition-colors duration-300">
          GIT_HUB
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#b9cacb] hover:text-[#f8d8ff] transition-colors duration-300">
          LINKED_IN
        </a>
        <a href="#contacto" className="text-[#b9cacb] hover:text-[#f8d8ff] transition-colors duration-300">
          TERMINAL_LOG
        </a>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 text-[#b9cacb] text-[10px] font-mono opacity-50">
        <span>LATENCY: 14ms</span>
        <span className="hidden sm:inline">|</span>
        <span>UPTIME: 99.9%</span>
        <span className="hidden sm:inline">|</span>
        <span>VER: 1.0.4-STABLE</span>
      </div>
    </footer>
  )
}