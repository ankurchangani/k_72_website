import { useContext, useEffect, useRef, useState } from 'react'
import { ModalContext } from '../../context/NavContext'

const ProjectDetailModal = () => {
    const { selectedProject, setSelectedProject } = useContext(ModalContext)
    const backdropRef = useRef(null)
    const [activeImageIndex, setActiveImageIndex] = useState(0)

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedProject(null)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [setSelectedProject])

    // Reset active image whenever selectedProject changes
    useEffect(() => {
        setActiveImageIndex(0)
    }, [selectedProject])

    if (!selectedProject) return null

    // Multi-shot gallery images fallback array
    const galleryImages = selectedProject.gallery && selectedProject.gallery.length > 0 
        ? selectedProject.gallery 
        : [
            selectedProject.image,
            'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg',
            'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg',
            'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg'
        ]

    const deliverablesRaw = selectedProject.deliverables || 'Identité visuelle, Campagne 360°, Plateforme Web, Direction artistique'
    const deliverablesList = deliverablesRaw.split(',').map(item => item.trim())

    const impact = selectedProject.impact || '+185% de notoriété spontanée & Médaille d\'or aux Prix Créa 2025'
    const description = selectedProject.description || "Positionner et affirmer la marque à travers une identité visuelle forte, une stratégie de contenu percutante et une exécution créative sans filtre."
    const year = selectedProject.year || '2025'

    const metrics = selectedProject.metrics || [
        { label: "Augmentation Notoriété", value: "+185%" },
        { label: "Portée Médias & Vues", value: "2.5M+" },
        { label: "Distinction Création", value: "Prix Créa" }
    ]

    return (
        <div 
            ref={backdropRef}
            onClick={(e) => { if (e.target === backdropRef.current) setSelectedProject(null) }}
            className='fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-2xl p-3 sm:p-6 lg:p-10 flex justify-center items-start text-white animate-fadeIn'
        >
            <div className='relative w-full max-w-6xl bg-gradient-to-b from-[#141414] via-[#0d0d0d] to-[#080808] border border-white/20 rounded-3xl p-5 sm:p-10 lg:p-12 my-4 sm:my-8 shadow-[0_0_80px_rgba(211,253,80,0.12)] overflow-hidden'>
                
                {/* Neon Accent Ambient Glow Backdrop */}
                <div className='absolute -top-32 -right-32 w-96 h-96 bg-[#D3FD50]/10 rounded-full blur-3xl pointer-events-none'></div>
                <div className='absolute -bottom-32 -left-32 w-96 h-96 bg-[#D3FD50]/5 rounded-full blur-3xl pointer-events-none'></div>

                {/* Header Controls */}
                <div className='flex items-center justify-between mb-6 border-b border-white/10 pb-6 relative z-10'>
                    <div>
                        <div className='flex items-center gap-3 mb-2'>
                            <span className='px-3 py-1 bg-[#D3FD50] text-black font-[font2] text-[10px] sm:text-xs font-bold uppercase rounded-full tracking-widest shadow-md'>
                                {selectedProject.category || 'CASE STUDY'}
                            </span>
                            <span className='text-white/40 font-[font2] text-xs uppercase tracking-widest'>
                                {selectedProject.client || 'K72 Client'}
                            </span>
                            <span className='text-white/20'>•</span>
                            <span className='text-white/50 font-[font2] text-xs font-mono'>
                                {year}
                            </span>
                        </div>

                        <h2 className='text-3xl sm:text-5xl lg:text-6xl font-[font2] uppercase tracking-tight font-bold text-white leading-none mt-1'>
                            {selectedProject.title || 'Projet K72'}
                        </h2>
                    </div>

                    {/* Pinned Close Button */}
                    <button 
                        onClick={() => setSelectedProject(null)}
                        aria-label="Fermer la modal"
                        className='group w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/5 border border-white/20 flex items-center justify-center hover:bg-[#D3FD50] hover:text-black hover:border-[#D3FD50] transition-all duration-300 cursor-pointer shadow-xl shrink-0'
                    >
                        <span className='text-xl sm:text-2xl font-bold transition-transform group-hover:rotate-90 duration-300'>✕</span>
                    </button>
                </div>

                {/* Main Showcase Image Display */}
                <div className='relative h-[300px] sm:h-[480px] lg:h-[550px] w-full rounded-2xl lg:rounded-3xl overflow-hidden mb-4 border border-white/15 bg-black/60 shadow-2xl group'>
                    <img 
                        className='h-full w-full object-cover transition-all duration-500 group-hover:scale-102' 
                        src={galleryImages[activeImageIndex]} 
                        alt={selectedProject.title} 
                    />

                    {/* Image Counter & Badge Overlay */}
                    <div className='absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-4 py-2 rounded-full border border-white/15 text-xs font-[font2] text-white/90 uppercase tracking-widest flex items-center gap-2'>
                        <span className='w-2 h-2 rounded-full bg-[#D3FD50] animate-pulse'></span>
                        <span>VUE {activeImageIndex + 1} SUR {galleryImages.length}</span>
                    </div>
                </div>

                {/* Gallery Thumbnail Selector Bar */}
                {galleryImages.length > 1 && (
                    <div className='flex items-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-thin'>
                        {galleryImages.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveImageIndex(idx)}
                                className={`relative h-20 w-32 sm:h-24 sm:w-40 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer shrink-0 ${
                                    activeImageIndex === idx 
                                        ? 'border-[#D3FD50] scale-105 shadow-[0_0_15px_rgba(211,253,80,0.4)]' 
                                        : 'border-white/20 opacity-60 hover:opacity-100 hover:border-white'
                                }`}
                            >
                                <img className='h-full w-full object-cover' src={img} alt={`Gallery view ${idx + 1}`} />
                            </button>
                        ))}
                    </div>
                )}

                {/* High Impact Key Stats Grid */}
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10'>
                    {metrics.map((metric, idx) => (
                        <div key={idx} className='bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-md hover:border-[#D3FD50]/50 transition-colors group'>
                            <span className='text-3xl sm:text-4xl lg:text-5xl font-[font2] font-bold text-[#D3FD50] block mb-1 group-hover:scale-105 transition-transform origin-left'>
                                {metric.value}
                            </span>
                            <span className='text-xs font-[font2] text-white/60 uppercase tracking-wider block'>
                                {metric.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Narrative Strategy & Deliverables Columns */}
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 border-t border-white/10 pt-10 relative z-10'>
                    
                    {/* Left Column: Creative Narrative & Strategy */}
                    <div className='lg:col-span-2 space-y-6'>
                        <div>
                            <span className='text-[#D3FD50] font-[font2] text-xs uppercase tracking-widest font-bold block mb-2'>
                                01 / L’ENJEU & LA STRATÉGIE
                            </span>
                            <h3 className='text-2xl sm:text-4xl font-[font2] uppercase text-white font-bold tracking-tight mb-4'>
                                L’étincelle qui change la trajectoire
                            </h3>
                            <p className='font-[font1] text-white/85 leading-relaxed text-base sm:text-lg'>
                                {description}
                            </p>
                        </div>

                        <div className='bg-white/5 border-l-4 border-[#D3FD50] p-5 sm:p-6 rounded-r-2xl text-white/90 font-[font1] italic text-sm sm:text-base leading-relaxed'>
                            “ Chez K72, chaque décision visuelle et stratégique est conçue pour provoquer une friction créative mémorable et ancrer la marque durablement. ”
                        </div>

                        <div>
                            <span className='text-[#D3FD50] font-[font2] text-xs uppercase tracking-widest font-bold block mb-2'>
                                02 / RÉSULTAT & IMPACT
                            </span>
                            <p className='font-[font1] text-white/85 leading-relaxed text-base sm:text-lg'>
                                {impact}
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Deliverables Badge Tags & Details Card */}
                    <div className='space-y-6'>
                        <div className='bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md space-y-6'>
                            <div>
                                <span className='text-[#D3FD50] font-[font2] text-xs uppercase tracking-widest font-bold block mb-3'>
                                    LIVRABLES DU PROJET
                                </span>
                                <div className='flex flex-wrap gap-2'>
                                    {deliverablesList.map((item, idx) => (
                                        <span 
                                            key={idx} 
                                            className='px-3.5 py-2 bg-black/60 border border-white/15 rounded-xl font-[font2] text-xs text-white/90 uppercase tracking-wider flex items-center gap-1.5'
                                        >
                                            <span className='text-[#D3FD50] font-bold'>✓</span> {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className='border-t border-white/10 pt-4'>
                                <span className='text-[#D3FD50] font-[font2] text-xs uppercase tracking-widest font-bold block mb-2'>
                                    CLIENT & PARTENAIRE
                                </span>
                                <p className='font-[font2] text-sm text-white font-bold uppercase tracking-wider'>
                                    {selectedProject.client || 'K72 Client'}
                                </p>
                            </div>
                        </div>

                        {/* Direct Inquiry CTA */}
                        <div className='bg-[#D3FD50] text-black p-6 rounded-2xl text-center space-y-3 shadow-xl'>
                            <h4 className='font-[font2] text-lg font-bold uppercase tracking-tight'>
                                Un projet similaire en tête?
                            </h4>
                            <p className='font-[font1] text-xs text-black/80 font-medium'>
                                Contactez notre équipe créative pour faire étinceler votre marque.
                            </p>
                            <button 
                                onClick={() => setSelectedProject(null)}
                                className='w-full bg-black text-white font-[font2] uppercase text-xs font-bold py-3 rounded-full hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer tracking-widest mt-2'
                            >
                                Contactez-nous →
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer Navigation Bar */}
                <div className='mt-12 pt-6 border-t border-white/10 flex justify-between items-center text-xs font-[font2] text-white/60 uppercase tracking-widest'>
                    <span>K72 CASE STUDY — {selectedProject.client}</span>
                    <button 
                        onClick={() => setSelectedProject(null)}
                        className='hover:text-[#D3FD50] cursor-pointer transition-colors font-bold'
                    >
                        FERMER L’ÉTUDE DE CAS ✕
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProjectDetailModal


