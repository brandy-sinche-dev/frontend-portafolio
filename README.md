# Neural Architect - Portfolio

Portfolio profesional desarrollado para Brandy Sinche Castellanos, Software Engineer especializado en Backend (Java/Spring Boot) y Arquitecturas Limpias.

El diseño se enfoca en una experiencia cyber-profesional de estética Neón (Glow Cyan & Purple) altamente responsive.

## Tecnologías Principales
- **Frontend Core:** React 19, TypeScript, Vite
- **Estilos:** Tailwind CSS v4, Custom CSS (Glassmorphism & Neon Effects)
- **Animaciones:** Framer Motion
- **Iconografía e Interfaz:** Lucide React, React Icons
- **Gestión de Datos & Estado:** TanStack React Query v5

## Instalación y Configuración
Este proyecto utiliza `pnpm` como gestor oficial de paquetes para garantizar rendimiento, seguridad y consistencia en el log de dependencias.

1. Instalar dependencias:
   ```bash
   pnpm install
   ```

2. Ejecutar entorno de desarrollo local:
   ```bash
   pnpm run dev
   ```

3. Construir para producción:
   ```bash
   pnpm run build
   ```
   *El build se generará en la carpeta `dist/` usando SWC y Vite.*

4. Validar el código (Linting):
   ```bash
   pnpm run lint
   ```

5. Auditar seguridad:
   ```bash
   pnpm audit
   ```

## Estructura del Proyecto
- `src/components`: Contiene todos los componentes de UI, desglosados en:
  - `layout/`: Navbar, Footer, MobileDrawer y MainLayout.
  - `sections/`: Hero, About, Skills, Experience, Projects y más.
  - `ui/`: Componentes atómicos reutilizables.
- `src/services`: Adaptadores para el consumo y fallback de datos del Backend.
- `src/styles`: CSS global (`globals.css`) con design tokens del tema y micro-interacciones.

## Personalización
La información dinámica que se muestra puede ser provista mediante una API externa. Cuando la conexión falla, se utiliza un *Fallback Data* incorporado localmente para que el sitio siempre rinda perfectamente. Puedes modificar estos datos de base revisando las constantes en la cabecera de las secciones (p.ej.: `src/components/sections/HeroSection.tsx`).

## Diseño y Animaciones
Se recomienda mantener la paleta y espaciado (margins y paddings responsive) existentes, así como limitarse al uso de `Framer Motion` con `viewport={{ once: true }}` para garantizar óptimo rendimiento gráfico.

## Licencia
MIT License (Ver archivo LICENSE)
