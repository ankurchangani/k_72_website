/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react'

export const LangContext = createContext()

export const translations = {
    fr: {
        projets: 'Projets',
        agence: 'Agence',
        contact: 'Contact',
        blogue: 'Blogue',
        menu: 'Menu',
        fermer: 'Fermer',
        toutVoir: 'Pour tout voir',
        toutSavoir: 'Pour tout savoir',
        envoyerFax: 'Pour envoyer un fax',
        lireArticles: 'Lire les articles',
        heroTagline: "L'étincelle qui génère la créativité",
        heroDesc: "K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.",
        soixanteDouze: "Soixan7e Douze",
        curiosityText: "Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.",
        voirProjet: "Voir le projet",
        politiqueConf: "Politique de confidentialité",
        avisConf: "Avis de confidentialité",
        rapportEthique: "Rapport éthique",
        optionsConsent: "Options de consentement",
        allRightsReserved: "Tous droits réservés"
    },
    en: {
        projets: 'Projects',
        agence: 'Agency',
        contact: 'Contact',
        blogue: 'Blog',
        menu: 'Menu',
        fermer: 'Close',
        toutVoir: 'See all work',
        toutSavoir: 'Discover K72',
        envoyerFax: 'Get in touch',
        lireArticles: 'Read articles',
        heroTagline: "The spark that generates creativity",
        heroDesc: "K72 is an agency that thinks every action to nurture the brand. Tomorrow, in 5 months, and in 5 years. We seek the friction that creates the spark to generate emotion. To ensure an honest relationship, we are unfiltered—we say what needs to be said, we do what needs to be done.",
        soixanteDouze: "Seventy Two",
        curiosityText: "Our curiosity feeds our creativity. We stay humble and say no to big egos, even yours. A brand is alive. It has values, a personality, a history. If we forget that, we might hit short-term numbers, but we kill it in the long run. That's why we commit to giving perspective—to build influential brands.",
        voirProjet: "View project",
        politiqueConf: "Privacy policy",
        avisConf: "Privacy notice",
        rapportEthique: "Ethics report",
        optionsConsent: "Consent options",
        allRightsReserved: "All rights reserved"
    }
}

export const LangProvider = ({ children }) => {
    const [lang, setLang] = useState('fr')

    const toggleLang = (selectedLang) => {
        if (selectedLang) {
            setLang(selectedLang)
        } else {
            setLang(prev => (prev === 'fr' ? 'en' : 'fr'))
        }
    }

    const t = translations[lang]

    return (
        <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
            {children}
        </LangContext.Provider>
    )
}

export default LangProvider
