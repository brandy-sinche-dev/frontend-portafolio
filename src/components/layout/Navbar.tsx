import React from 'react'
import { Terminal } from 'lucide-react'
import { useNavbar } from '../../contexts/NavbarContext'

export const Navbar: React.FC = () => {
  const { isOpen, toggleMenu } = useNavbar()

  const navLinks = [
    { name: 'Inicio', href: '#inicio', active: true },
    { name: 'Sobre mí', href: '#sobre-mi' },
    { name: 'Skills', href: '#skills' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Experiencia', href: '#experiencia' },
    { name: 'Contacto', href: '#contacto' },
  ]

  return (
    <header className="fixed top-0 left-0 w-full z-[60] flex justify-between items-center px-4 md:px-6 h-16 bg-[#12131a]/80 backdrop-blur-xl border-b border-[#3a494b]/30 shadow-[0_0_15px_rgba(0,219,231,0.2)]">
      <div className="font-mono text-sm md:text-base text-[#00f2ff] tracking-widest font-bold z-50">
        NEURAL_ARCHITECT_v1.0
      </div>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex gap-6 xl:gap-8">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={`font-mono text-xs tracking-widest uppercase transition-colors duration-300 font-semibold ${
              link.active
                ? 'text-[#e1fdff] border-b-2 border-[#00f2ff] pb-1'
                : 'text-[#b9cacb] hover:text-[#74f5ff]'
            }`}
          >
            {link.name}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4 z-50">
        <Terminal className="hidden sm:block text-[#e1fdff] w-5 h-5 cursor-pointer hover:text-[#00f2ff] transition-colors" />
        
        {/* Mobile Burger Toggle */}
        <button
          onClick={toggleMenu}
          className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#00f2ff] transition-transform duration-300 ${
              isOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#00f2ff] transition-opacity duration-300 ${
              isOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#00f2ff] transition-transform duration-300 ${
              isOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>
    </header>
  )
}