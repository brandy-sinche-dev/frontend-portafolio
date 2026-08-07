import React from 'react'
import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { ContactForm } from '../ui/ContactForm'

export const ContactSection: React.FC = () => {
  return (
    <section id="contacto" className="py-20 px-4 md:px-6 max-w-[1280px] mx-auto relative z-10">
      <SectionTitle title="CONTACT_COMMUNICATIONS" subtitle="SYS.TRANSMIT_DATA" />

      {/* Subtítulo estilo Terminal */}
      <div className="font-mono text-xs text-[#b9cacb] mb-10 flex items-center gap-2">
        <Terminal className="w-4 h-4 text-[#00f2ff] shrink-0" />
        <span>Canal encriptado directo para consultas, propuestas de proyectos e integración.</span>
      </div>

      {/* Contenedor de Terminal Cyberpunk */}
      <motion.div
        className="max-w-3xl mx-auto bg-[#12131a]/90 border border-[#3a494b]/60 rounded-none shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden backdrop-blur-xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Barra superior estilo macOS / HUD */}
        <div className="bg-[#0c0e14] border-b border-[#3a494b]/50 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-400/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-400/50" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-400/50" />
          </div>

          <span className="font-mono text-[11px] text-[#b9cacb] tracking-widest font-semibold flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#00f2ff]" /> bash - ./Send_message.exe
          </span>

          <span className="font-mono text-[10px] text-[#00f2ff]">SECURE_TLS</span>
        </div>

        {/* Cuerpo de la Terminal */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Header Prompt de la Terminal */}
          <div className="font-mono text-xs space-y-2 border-b border-[#3a494b]/30 pb-4">
            <p className="text-[#b9cacb]">
              <span className="text-emerald-400">user@neural_architect</span>:
              <span className="text-[#00f2ff]">~</span>$ ./Send_message.exe
            </p>
            <p className="text-[#00f2ff] font-semibold animate-pulse">
              [INITIALIZING SECURE PROTOCOL...]
            </p>
            <p className="text-[#b9cacb] text-[11px]">
              Ready to transmit payload. Complete the required parameters below:
            </p>
          </div>

          {/* Formulario integrado */}
          <ContactForm />

          {/* Prompt de espera (Cursor Intermitente) */}
          <div className="border-t border-[#3a494b]/30 pt-4 font-mono text-xs text-[#00f2ff] flex items-center gap-1">
            <span>&gt; Waiting for input</span>
            <span className="w-2 h-4 bg-[#00f2ff] inline-block animate-pulse" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}