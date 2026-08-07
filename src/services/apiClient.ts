import axios from 'axios'

export const apiClient = axios.create({
  // Lee VITE_API_URL o VITE_API_BASE_URL, y si falla usa Render directamente
  baseURL:
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    'https://backend-portafolio-brandy.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 segundos para dar tiempo a Render de despertar
})

export default apiClient