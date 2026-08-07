import React, { useState } from 'react'
import { useForm as useHookForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import { portfolioService } from '../../services/portfolioService'

// Esquema de validación Zod para campos de la terminal
const contactSchema = z.object({
  name: z.string().min(2, { message: 'ERR: IDENT_NAME debe tener al menos 2 caracteres.' }),
  email: z.string().email({ message: 'ERR: COMMS_CHANNEL debe ser un email válido.' }),
  message: z.string().min(10, { message: 'ERR: MESSAGE_PAYLOAD demasiado corto (min 10 chars).' }),
})

type ContactFormData = z.infer<typeof contactSchema>

interface FeedbackState {
  type: 'success' | 'error'
  message: string
}

export const ContactForm: React.FC = () => {
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useHookForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setFeedback(null)
    try {
      // Envío del payload directamente al endpoint de Spring Boot
      await portfolioService.sendMessage(data)

      setFeedback({
        type: 'success',
        message: 'TRANSMISSION_SUCCESS: El mensaje fue entregado con éxito al backend. Protocolo finalizado.',
      })
      reset()
    } catch (err) {
      console.error('Error al enviar el payload de contacto:', err)
      setFeedback({
        type: 'error',
        message: 'ERR_REST_FAIL: Ocurrió un error al conectar con el servidor backend. Por favor intenta más tarde.',
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 font-mono text-xs">
      {/* Campo: IDENT_NAME */}
      <div className="space-y-2">
        <label htmlFor="name" className="text-[#00f2ff] flex items-center gap-2">
          <span>&gt; IDENT_NAME:</span>
          <span className="text-[10px] text-[#b9cacb]">(Nombre completo o alias)</span>
        </label>
        <input
          id="name"
          type="text"
          placeholder="Ej: Alex Mercer"
          disabled={isSubmitting}
          {...register('name')}
          className="w-full bg-[#0c0e14] border border-[#3a494b]/60 text-[#e1fdff] px-4 py-2.5 outline-none focus:border-[#00f2ff] focus:shadow-[0_0_10px_rgba(0,219,231,0.2)] transition-all font-mono disabled:opacity-50"
        />
        {errors.name && (
          <p className="text-red-400 text-[10px] flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.name.message}
          </p>
        )}
      </div>

      {/* Campo: COMMS_CHANNEL */}
      <div className="space-y-2">
        <label htmlFor="email" className="text-[#00f2ff] flex items-center gap-2">
          <span>&gt; COMMS_CHANNEL:</span>
          <span className="text-[10px] text-[#b9cacb]">(Correo de contacto)</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="Ej: alex@matrix.net"
          disabled={isSubmitting}
          {...register('email')}
          className="w-full bg-[#0c0e14] border border-[#3a494b]/60 text-[#e1fdff] px-4 py-2.5 outline-none focus:border-[#00f2ff] focus:shadow-[0_0_10px_rgba(0,219,231,0.2)] transition-all font-mono disabled:opacity-50"
        />
        {errors.email && (
          <p className="text-red-400 text-[10px] flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.email.message}
          </p>
        )}
      </div>

      {/* Campo: MESSAGE_PAYLOAD */}
      <div className="space-y-2">
        <label htmlFor="message" className="text-[#00f2ff] flex items-center gap-2">
          <span>&gt; MESSAGE_PAYLOAD:</span>
          <span className="text-[10px] text-[#b9cacb]">(Contenido del mensaje)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Escribe el mensaje o especificaciones del proyecto aquí..."
          disabled={isSubmitting}
          {...register('message')}
          className="w-full bg-[#0c0e14] border border-[#3a494b]/60 text-[#e1fdff] p-4 outline-none focus:border-[#00f2ff] focus:shadow-[0_0_10px_rgba(0,219,231,0.2)] transition-all font-mono resize-none disabled:opacity-50"
        />
        {errors.message && (
          <p className="text-red-400 text-[10px] flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.message.message}
          </p>
        )}
      </div>

      {/* Botón Submit & State */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-[#1e1f26] border border-[#00f2ff]/60 text-[#00f2ff] font-bold font-mono tracking-wider hover:bg-[#00f2ff] hover:text-[#0c0e14] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer shadow-[0_0_15px_rgba(0,219,231,0.15)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#00f2ff]" />
              <span>TRANSMITTING_PAYLOAD...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span>ENVIAR_PAQUETE</span>
            </>
          )}
        </button>
      </div>

      {/* Mensaje de Feedback */}
      {feedback && (
        <div
          className={`p-3 bg-[#1e1f26] border text-[11px] flex items-start gap-2 ${
            feedback.type === 'success'
              ? 'border-emerald-500/40 text-emerald-400'
              : 'border-red-500/40 text-red-400'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          )}
          <p>{feedback.message}</p>
        </div>
      )}
    </form>
  )
}