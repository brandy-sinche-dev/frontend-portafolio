import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Utilidad para combinar clases de Tailwind CSS de forma segura.
 * Usa clsx para condicionales y tailwind-merge para resolver conflictos.
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-primary-container', className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
