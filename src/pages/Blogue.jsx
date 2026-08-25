import { useState } from 'react'

const Blogue = () => {
    const [activeArticle, setActiveArticle] = useState(null)

    const articles = [
        {
            id: 1,
            title: "L'IA générative et l'étincelle créative dans la publicité",
            date: "14 Février 2026",
            readTime: "5 min de lecture",
            category: "Intelligence Artificielle",
            image: "https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg",
            excerpt: "Comment ChatGPT et les modèles génératifs transforment le travail des agences tout en exigeant une intuition humaine plus forte que jamais.",
            content: "L'intelligence artificielle générative n'est pas un substitut à l'audace créative. Elle constitue au contraire un catalyseur qui nous force à éliminer le superflu pour nous concentrer sur ce qui compte vraiment : l'étincelle émotionnelle. Chez K72, nous l'utilisons pour accélérer l'exploration conceptuelle sans jamais compromettre l'authenticité de la marque."
        },
        {
            id: 2,
            title: "Bâtir des marques influentes pour les 5 prochaines années",
            date: "28 Janvier 2026",
            readTime: "7 min de lecture",
            category: "Stratégie de Marque",
            image: "https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg",
            excerpt: "Pourquoi viser les gains à court terme peut ruiner le capital de marque à long terme, et comment maintenir une vision constante.",
            content: "Une marque vivante ne se résume pas à ses campagnes trimestrielles. Elle s'incarne dans une personnalité forte, des valeurs assumées et une voix constante. Pour assurer une relation honnête avec son public, il faut oser dire ce qui doit être dit et éviter le piège du consensus tiède."
        },
        {
            id: 3,
            title: "La friction créative : la méthode K72 décryptée",
            date: "10 Janvier 2026",
            readTime: "4 min de lecture",
            category: "Culture Agency",
            image: "https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg",
            excerpt: "Quand les idées s'entrechoquent sans egos, c'est là que surgissent les concepts mémorables.",
            content: "Dire non aux gros egos n'est pas une formule de politesse : c'est un impératif de performance créative. En encourageant un débat honnête et sans filtre entre designers, concepteurs et stratèges, nous garantissons des solutions percutantes."
        }
    ]

    return (
        <div className='bg-black text-white min-h-screen lg:p-8 p-4 pt-28 lg:pt-44 pb-24 max-w-7xl mx-auto'>
            {/* Header */}
            <div className='mb-12 lg:mb-20'>
                <span className='text-[#D3FD50] font-[font2] text-xs uppercase tracking-widest'>Blogue & Perspectives — K72</span>
                <h1 className='font-[font2] text-5xl sm:text-7xl lg:text-[8vw] uppercase tracking-tight font-bold mt-2'>
                    Blogue
                </h1>
                <p className='font-[font1] text-white/60 text-base sm:text-xl max-w-2xl mt-2'>
                    Nos réflexions, analyses et coulisses créatives sur l’évolution du branding, du design et des idées.
                </p>
            </div>

            {/* Articles Grid */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                {articles.map((art) => (
                    <article 
                        key={art.id} 
                        onClick={() => setActiveArticle(art)}
                        className='group bg-[#0e0e0e] border border-white/10 rounded-3xl overflow-hidden cursor-pointer hover:border-[#D3FD50] transition-all duration-300 flex flex-col justify-between'
                    >
                        <div>
                            <div className='h-48 sm:h-60 w-full overflow-hidden'>
                                <img className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-500' src={art.image} alt={art.title} />
                            </div>
                            <div className='p-6'>
                                <div className='flex items-center justify-between text-xs font-[font2] text-[#D3FD50] uppercase tracking-wider mb-3'>
                                    <span>{art.category}</span>
                                    <span className='text-white/40'>{art.readTime}</span>
                                </div>
                                <h2 className='text-xl font-[font2] uppercase font-bold leading-tight group-hover:text-[#D3FD50] transition-colors mb-3'>
                                    {art.title}
                                </h2>
                                <p className='font-[font1] text-xs sm:text-sm text-white/70 line-clamp-3 leading-relaxed'>
                                    {art.excerpt}
                                </p>
                            </div>
                        </div>
                        <div className='p-6 pt-0 flex justify-between items-center text-xs font-[font2] text-white/40 uppercase tracking-widest border-t border-white/5 mt-4'>
                            <span>{art.date}</span>
                            <span className='group-hover:translate-x-1 transition-transform text-[#D3FD50]'>Lire →</span>
                        </div>
                    </article>
                ))}
            </div>

            {/* Article Modal */}
            {activeArticle && (
                <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-lg p-4 sm:p-8 animate-fadeIn overflow-y-auto'>
                    <div className='relative w-full max-w-4xl bg-[#0e0e0e] border border-white/20 rounded-3xl p-6 sm:p-12 my-auto shadow-2xl'>
                        <button 
                            onClick={() => setActiveArticle(null)}
                            className='absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D3FD50] hover:text-black hover:border-[#D3FD50] transition-all duration-300 cursor-pointer font-bold'
                        >
                            ✕
                        </button>

                        <span className='text-[#D3FD50] font-[font2] text-xs uppercase tracking-widest'>{activeArticle.category} • {activeArticle.readTime}</span>
                        <h2 className='text-3xl sm:text-5xl font-[font2] uppercase tracking-tight font-bold mt-2 mb-4'>
                            {activeArticle.title}
                        </h2>
                        <span className='text-xs font-[font2] text-white/40 uppercase tracking-widest block mb-6'>{activeArticle.date}</span>

                        <div className='h-[250px] sm:h-[350px] w-full rounded-2xl overflow-hidden mb-6 border border-white/10'>
                            <img className='h-full w-full object-cover' src={activeArticle.image} alt={activeArticle.title} />
                        </div>

                        <div className='font-[font1] text-white/80 leading-relaxed text-sm sm:text-base space-y-4 border-t border-white/10 pt-6'>
                            <p className='font-bold text-white text-base sm:text-lg leading-snug'>{activeArticle.excerpt}</p>
                            <p>{activeArticle.content}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Blogue
