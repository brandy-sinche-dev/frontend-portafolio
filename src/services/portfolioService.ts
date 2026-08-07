import { apiClient } from './apiClient'
import {
  UserProfile,
  Project,
  Technology,
  Experience,
  Education,
  Certificate,
  SocialLink,
  PaginatedResponse,
} from '../types/api'

// Define el tipo de payload para el mensaje
export interface ContactMessagePayload {
  name: string
  email: string
  message: string
}

export const portfolioService = {
  // Obtener perfil público[cite: 1]
  getProfile: async (): Promise<UserProfile> => {
    const { data } = await apiClient.get<UserProfile>('/users/profile')
    return data
  },

  // Obtener proyectos[cite: 1]
  getProjects: async (): Promise<Project[]> => {
    const { data } = await apiClient.get<PaginatedResponse<Project> | Project[]>('/projects')
    return Array.isArray(data) ? data : data.data
  },

  // Obtener tecnologías / habilidades[cite: 1]
  getTechnologies: async (): Promise<Technology[]> => {
    const { data } = await apiClient.get<PaginatedResponse<Technology> | Technology[]>('/technologies')
    return Array.isArray(data) ? data : data.data
  },

  // Obtener experiencias laborales[cite: 1]
  getExperiences: async (): Promise<Experience[]> => {
    const { data } = await apiClient.get<PaginatedResponse<Experience> | Experience[]>('/experiences')
    return Array.isArray(data) ? data : data.data
  },

  // Obtener educación[cite: 1]
  getEducations: async (): Promise<Education[]> => {
    const { data } = await apiClient.get<PaginatedResponse<Education> | Education[]>('/educations')
    return Array.isArray(data) ? data : data.data
  },

  // Obtener certificados[cite: 1]
  getCertificates: async (): Promise<Certificate[]> => {
    const { data } = await apiClient.get<PaginatedResponse<Certificate> | Certificate[]>('/certificates')
    return Array.isArray(data) ? data : data.data
  },

  // Obtener redes sociales[cite: 1]
  getSocialLinks: async (): Promise<SocialLink[]> => {
    const { data } = await apiClient.get<PaginatedResponse<SocialLink> | SocialLink[]>('/social-links')
    return Array.isArray(data) ? data : data.data
  },

  // Enviar mensaje de contacto
  sendMessage: async (payload: ContactMessagePayload): Promise<void> => {
    await apiClient.post('/contact', payload) // Cambia '/contact' si tu endpoint en Spring Boot usa otro path (ej: '/messages')
  },
}