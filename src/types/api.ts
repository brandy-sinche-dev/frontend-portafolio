// Estructura de respuesta paginada genérica
export interface PaginatedResponse<T> {
  data: T[]
  meta?: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

// 1. Profile / User
export interface UserProfile {
  name: string
  email: string
  avatar?: string
  bio?: string
  phone?: string
}

// 2. Technology[cite: 1]
export interface Technology {
  id: string
  name: string
  iconUrl?: string
  category?: string
}

// 3. Project[cite: 1]
export interface Project {
  id: string
  title: string
  description: string
  imageUrl?: string
  githubUrl?: string
  demoUrl?: string
  status?: string
  startDate?: string
  endDate?: string
  technologyIds?: string[]
  technologies?: Technology[]
}

// 4. Experience[cite: 1]
export interface Experience {
  id: string
  company: string
  position: string
  description?: string
  startDate?: string
  endDate?: string
  current?: boolean
}

// 5. Education[cite: 1]
export interface Education {
  id: string
  institution: string
  degree: string
  description?: string
  startDate?: string
  endDate?: string
}

// 6. Certificate[cite: 1]
export interface Certificate {
  id: string
  name: string
  institution?: string
  credentialUrl?: string
  imageUrl?: string
  issueDate?: string
  expirationDate?: string
}

// 7. Social Link[cite: 1]
export interface SocialLink {
  id: string
  platform: string
  url: string
  icon?: string
}