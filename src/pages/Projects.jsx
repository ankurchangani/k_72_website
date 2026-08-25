import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useState } from 'react'
import ProjectCard from '../components/projects/ProjectCard'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
  const containerRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('TOUT')

  const filterCategories = ['TOUT', 'BRANDING', 'DESIGN', 'DIGITAL', 'CAMPAGNE']

  const allProjects = [
    {
      id: 1,
      title: 'Jean Coutu — Campagne Santé',
      client: 'PJC Jean Coutu',
      category: 'CAMPAGNE',
      year: '2025',
      image: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
      gallery: [
        'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg',
        'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg'
      ],
      metrics: [
        { label: "Notoriété Spontanée", value: "+185%" },
        { label: "Impression Télé & Web", value: "8.4M" },
        { label: "Reconnaissance Créa", value: "Médaille d’Or" }
      ],
      deliverables: 'Campagne Télé & Web, Affichage national, Stratégie médias sociaux',
      impact: 'Sensibilisation record à l’échelle provinciale et Médaille d’or aux Prix Créa 2025.',
      description: 'Sensibiliser le grand public à l’importance du bilan de santé préventif avec une approche visuelle poignante, humaine et sans filtre.'
    },
    {
      id: 2,
      title: 'Widescape — Stand-Up Snowmobile',
      client: 'Widescape',
      category: 'BRANDING',
      year: '2025',
      image: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
      gallery: [
        'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg',
        'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg'
      ],
      metrics: [
        { label: "Vues Vidéo Révélation", value: "2.5M+" },
        { label: "Pays de Lancement", value: "12 Pays" },
        { label: "Portée Internationale", value: "+340%" }
      ],
      deliverables: 'Identité globale de marque, Direction de création, Kit Média international',
      impact: 'Lancement mondial couronné de succès dans 12 pays avec engouement médiatique sans précédent.',
      description: 'Positionner Widescape comme le nouveau pionnier incontournable des sports de glisse hivernaux extrêmes à travers une image haute adrénaline.'
    },
    {
      id: 3,
      title: 'Fromagerie OKA — Héritage',
      client: 'Agropur / OKA',
      category: 'DESIGN',
      year: '2025',
      image: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
      gallery: [
        'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg'
      ],
      metrics: [
        { label: "Croissance Ventes Q1", value: "+34%" },
        { label: "Part de Marché", value: "Top #1" },
        { label: "Adhésion Consommateurs", value: "96%" }
      ],
      deliverables: 'Redesign d’emballage, Packaging de luxe, Campagne de lancement',
      impact: '+34% de ventes directes en magasin au 1er trimestre post-lancement.',
      description: 'Moderniser l’image d’un fromage d’exception centenaire tout en honorant son savoir-faire monastique artisanal et noble.'
    },
    {
      id: 4,
      title: 'Opto-Réseau — Vision d’Avenir',
      client: 'Opto-Réseau',
      category: 'DIGITAL',
      year: '2024',
      image: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg',
      gallery: [
        'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
      ],
      metrics: [
        { label: "Rendez-Vous en Ligne", value: "+120%" },
        { label: "Taux de Conversion", value: "4.8%" },
        { label: "Engagement Mobile", value: "+95%" }
      ],
      deliverables: 'Expérience Web E-Commerce, UX/UI, Module d’essayage virtuel 3D',
      impact: 'Révolution numérique pour le réseau d’optométristes indépendants avec adoption massive.',
      description: 'Concevoir un écosystème numérique fluide et élégant connectant les professionnels de la vue aux patients urbains modernes.'
    },
    {
      id: 5,
      title: 'La Majeure — Son Sur Mesure',
      client: 'La Majeure',
      category: 'DIGITAL',
      year: '2024',
      image: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
      gallery: [
        'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
      ],
      metrics: [
        { label: "Prix Distinction", value: "Best Audio" },
        { label: "Temps Moyen de Visite", value: "4m 12s" },
        { label: "Écoutes Audio Web", value: "500K+" }
      ],
      deliverables: 'Plateforme Audio Immersive, Branding sonore, Site interactif',
      impact: 'Décerné Prix du Meilleur Studio de Production Audio 2024.',
      description: 'Créer une vitrine sonore interactive captivante mettant en lumière les productions audio les plus ambitieuses et créatives.'
    },
    {
      id: 6,
      title: 'Microbrasserie Shelton — Bières Artisanales',
      client: 'Shelton',
      category: 'DESIGN',
      year: '2024',
      image: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg',
      gallery: [
        'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
        'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
      ],
      metrics: [
        { label: "Points de Vente", value: "450+" },
        { label: "Volume de Brassin", value: "+210%" },
        { label: "Adhésion Marque", value: "Excellente" }
      ],
      deliverables: 'Design d’étiquettes, Illustration sur canette, Stratégie de marque',
      impact: 'Distribution étendue à plus de 450 détaillants spécialisés en moins de 6 mois.',
      description: 'Célébrer la culture brassicole indépendante avec un système visuel illustratif audacieux, décalé et hautement mémorable.'
    }
  ]

  const filteredProjects = activeFilter === 'TOUT' 
    ? allProjects 
    : allProjects.filter(p => p.category === activeFilter)

  useGSAP(() => {
    const items = containerRef.current?.querySelectorAll('.project-item')
    if (!items || items.length === 0) return

    gsap.fromTo(items, 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        stagger: 0.1, 
        ease: 'power3.out'
      }
    )
  }, { dependencies: [activeFilter], scope: containerRef })

  return (
    <div ref={containerRef} className='bg-black text-white min-h-screen lg:p-8 p-4 pt-28 lg:pt-44 pb-24 max-w-7xl mx-auto'>
      <div className='mb-10 lg:mb-16'>
        <h2 className='font-[font2] text-5xl sm:text-7xl lg:text-[8vw] uppercase tracking-tight font-bold leading-none'>
          Projets ({filteredProjects.length})
        </h2>
        <p className='font-[font1] text-white/60 text-base sm:text-xl max-w-xl mt-3 mb-8'>
          Une sélection de nos réalisations les plus marquantes créées pour transformer les marques.
        </p>

        {/* Filter Categories Bar */}
        <div className='flex flex-wrap items-center gap-2.5 font-[font2] text-xs uppercase tracking-widest pt-4 border-t border-white/10'>
          {filterCategories.map((cat, i) => (
            <button 
              key={i}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                activeFilter === cat 
                  ? 'bg-[#D3FD50] text-black border-[#D3FD50] font-bold shadow-lg scale-105' 
                  : 'bg-white/5 border-white/15 text-white/70 hover:border-white hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Projects */}
      {filteredProjects.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10'>
          {filteredProjects.map((proj) => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      ) : (
        <div className='py-20 text-center text-white/50 font-[font2] uppercase tracking-wider text-sm border border-dashed border-white/15 rounded-3xl'>
          Aucun projet trouvé dans cette catégorie pour le moment.
        </div>
      )}
    </div>
  )
}

export default Projects

