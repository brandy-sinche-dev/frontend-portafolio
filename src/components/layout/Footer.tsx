import React from 'react'
import { Terminal, Mail, Heart } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#3a494b]/40 bg-[#0c0e14] py-12 px-4 md:px-6 relative z-10 font-mono text-xs text-[#b9cacb]">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Identificador y Brand */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#12131a] border border-[#00f2ff]/40 text-[#00f2ff]">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-[#e1fdff] font-['Orbitron'] tracking-wider block">
              BRANDY_SINCHE.DEV
            </span>
            <span className="text-[10px] text-[#00f2ff]">v2.026.08 — SYS_STABLE</span>
          </div>
        </div>

        {/* Enlaces Sociales */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/brandy-sinche-dev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de GitHub"
            className="p-2 bg-[#12131a] border border-[#3a494b]/50 text-[#b9cacb] hover:text-[#00f2ff] hover:border-[#00f2ff]/60 transition-all focus:outline-none focus:ring-2 focus:ring-[#00f2ff]"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/brandy-sinche-castellanos-690a5a25b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de LinkedIn"
            className="p-2 bg-[#12131a] border border-[#3a494b]/50 text-[#b9cacb] hover:text-[#00f2ff] hover:border-[#00f2ff]/60 transition-all focus:outline-none focus:ring-2 focus:ring-[#00f2ff]"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:[brandy.sinche.dev@gamil.com]"
            aria-label="Enviar correo electrónico"
            className="p-2 bg-[#12131a] border border-[#3a494b]/50 text-[#b9cacb] hover:text-[#00f2ff] hover:border-[#00f2ff]/60 transition-all focus:outline-none focus:ring-2 focus:ring-[#00f2ff]"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="text-center md:text-right text-[10px] space-y-1">
          <p>© {new Date().getFullYear()} ALL RIGHTS RESERVED. ARCHITECTED WITH REACT & TAILWIND.</p>
          <p className="text-[#00f2ff]/70 flex items-center justify-center md:justify-end gap-1">
            <span>BUILT WITH PRECISION & PASSION</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  )
}