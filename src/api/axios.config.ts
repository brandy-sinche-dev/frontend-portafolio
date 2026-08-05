import axios from 'axios'

/**
 * Instancia base de Axios para el portafolio.
 *
 * En esta fase (pública), no se añaden interceptores de autenticación JWT.
 * Los interceptores de auth se implementarán en la Fase 2 (panel administrativo).
 *
 * La baseURL se lee desde la variable de entorno VITE_API_URL.
 * Si no está definida, apunta a localhost:3000 para desarrollo.
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10_000, // 10 segundos
})

// ── Interceptor de respuesta: manejo global de errores
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Se puede extender aquí con logging o notificaciones cuando se integre la API
    return Promise.reject(error instanceof Error ? error : new Error(String(error)))
  },
)

export default apiClient
