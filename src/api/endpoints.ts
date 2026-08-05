/**
 * Constantes de endpoints de la API del portafolio.
 *
 * ESTADO: Placeholder — se completarán cuando se reciba la documentación Swagger del backend.
 * Los nombres seguirán la convención REST del backend NestJS.
 */

export const ENDPOINTS = {
  about:          '/about',
  skills:         '/skills',
  projects:       '/projects',
  experiences:    '/experiences',
  certifications: '/certifications',
  contact:        '/contact',
  cv:             '/cv/download',
} as const

export type Endpoint = (typeof ENDPOINTS)[keyof typeof ENDPOINTS]
