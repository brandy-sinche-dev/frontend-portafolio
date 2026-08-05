/**
 * Secciones de navegación de la SPA.
 * Usadas en Navbar, MobileDrawer y useScrollSpy.
 */

export interface NavSection {
  id:    string
  label: string
  href:  string
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'inicio',          label: 'Inicio',      href: '#inicio' },
  { id: 'sobre-mi',        label: 'Sobre mí',    href: '#sobre-mi' },
  { id: 'skills',          label: 'Skills',      href: '#skills' },
  { id: 'proyectos',       label: 'Proyectos',   href: '#proyectos' },
  { id: 'experiencia',     label: 'Experiencia', href: '#experiencia' },
  { id: 'contacto',        label: 'Contacto',    href: '#contacto' },
] as const
