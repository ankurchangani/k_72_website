/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LangProvider } from './LangContext'

export const NavbarContext = createContext()
export const NavbarColorContext = createContext()
export const ModalContext = createContext()

const NavContext = ({ children }) => {
    const [navColor, setNavColor] = useState('white')
    const [navOpen, setNavOpen] = useState(false)

    // Modal States
    const [contactOpen, setContactOpen] = useState(false)
    const [legalModalContent, setLegalModalContent] = useState(null)
    const [selectedProject, setSelectedProject] = useState(null)

    const locate = useLocation().pathname

    useEffect(() => {
        setNavOpen(false)
        setSelectedProject(null)
        setContactOpen(false)
        setLegalModalContent(null)
    }, [locate])

    useEffect(() => {
        if (navOpen || contactOpen || legalModalContent || selectedProject) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }

        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [navOpen, contactOpen, legalModalContent, selectedProject])


    return (
        <LangProvider>
            <NavbarContext.Provider value={[navOpen, setNavOpen]}>
                <NavbarColorContext.Provider value={[navColor, setNavColor]}>
                    <ModalContext.Provider value={{
                        contactOpen, setContactOpen,
                        legalModalContent, setLegalModalContent,
                        selectedProject, setSelectedProject
                    }}>
                        {children}
                    </ModalContext.Provider>
                </NavbarColorContext.Provider>
            </NavbarContext.Provider>
        </LangProvider>
    )
}

export default NavContext