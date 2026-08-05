import React from 'react'
import { Terminal, Share2 } from 'lucide-react'
import { useNavbar } from '../../contexts/NavbarContext'

export const MobileDrawer: React.FC = () => {
  const { isOpen, closeMenu } = useNavbar()

  const navLinks = [
    { name: 'INICIO', href: '#inicio' },
    { name: 'SOBRE_MÍ', href: '#sobre-mi' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROYECTOS', href: '#proyectos' },
    { name: 'EXPERIENCIA', href: '#experiencia' },
    { name: 'CONTACTO', href: '#contacto' },
  ]

  return (
    <div
      className={`fixed inset-0 bg-[#12131a]/95 backdrop-blur-2xl z-50 lg:hidden flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {navLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={closeMenu}
          className="text-2xl font-bold tracking-wider text-[#e1fdff] hover:text-[#00f2ff] transition-colors"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          {link.name}
        </a>
      ))}

      <div className="pt-8 border-t border-[#3a494b]/30 w-1/2 flex justify-center gap-6 text-[#00f2ff]">
        <Share2 className="w-6 h-6 cursor-pointer" />
        <Terminal className="w-6 h-6 cursor-pointer" />
      </div>
    </div>
  )
}