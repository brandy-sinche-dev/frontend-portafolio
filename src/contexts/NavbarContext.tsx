import React, { createContext, useContext, useState } from 'react'

interface NavbarContextType {
  isOpen: boolean
  toggleMenu: () => void
  closeMenu: () => void
}

const NavbarContext = createContext<NavbarContextType | undefined>(undefined)

export const NavbarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen((prev) => !prev)
  const closeMenu = () => setIsOpen(false)

  return (
    <NavbarContext.Provider value={{ isOpen, toggleMenu, closeMenu }}>
      {children}
    </NavbarContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useNavbar = () => {
  const context = useContext(NavbarContext)
  if (!context) throw new Error('useNavbar must be used within NavbarProvider')
  return context
}