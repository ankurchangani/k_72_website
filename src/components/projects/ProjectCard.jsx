import { useContext } from 'react'
import { ModalContext } from '../../context/NavContext'

const ProjectCard = ({ project, title1, client1, category1, image1, title2, client2, category2, image2 }) => {
    const { setSelectedProject } = useContext(ModalContext)

    if (project) {
        return (
            <div 
                onClick={() => setSelectedProject(project)}
                className='project-item group relative w-full h-[380px] sm:h-[520px] lg:h-[600px] rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer border border-white/15 transition-all duration-500 hover:border-[#D3FD50] hover:shadow-[0_0_40px_rgba(211,253,80,0.22)]'
            >
                <img 
                    className='h-full w-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out' 
                    src={project.image} 
                    alt={project.title} 
                />

                {/* Floating Top Year Badge */}
                <div className='absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-[font2] text-white/90 font-mono z-10'>
                    {project.year || '2025'}
                </div>
                
                {/* Always Visible Bottom Bar Info */}
                <div className='absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-6 sm:p-8 flex flex-col justify-end transition-all duration-300 z-10'>
                    <div className='flex items-center gap-2.5 mb-2'>
                        <span className='px-3 py-1 bg-[#D3FD50] text-black font-[font2] text-[10px] sm:text-xs font-bold uppercase rounded-full tracking-widest shadow-md'>
                            {project.category}
                        </span>
                        <span className='text-white/70 font-[font2] text-xs uppercase tracking-widest font-semibold'>
                            {project.client}
                        </span>
                    </div>
                    <h3 className='text-2xl sm:text-3xl lg:text-4xl font-[font2] uppercase font-bold text-white tracking-tight group-hover:text-[#D3FD50] transition-colors duration-300 leading-tight'>
                        {project.title}
                    </h3>
                </div>

                {/* Hover Action Overlay */}
                <div className='opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 z-20'>
                    <span className='uppercase text-sm sm:text-base lg:text-lg font-[font2] font-bold border-2 py-3.5 px-8 text-black bg-[#D3FD50] border-[#D3FD50] rounded-full transition-all duration-300 group-hover:scale-105 shadow-2xl tracking-widest flex items-center gap-2'>
                        Voir l’étude de cas <span className='group-hover:translate-x-1 transition-transform'>→</span>
                    </span>
                </div>
            </div>
        )
    }

    return (
        <>
            <div 
                onClick={() => setSelectedProject({
                    title: title1 || 'Projet K72',
                    client: client1 || 'Client K72',
                    category: category1 || 'Branding & Design',
                    image: image1
                })}
                className='w-full lg:w-1/2 group transition-all duration-500 relative rounded-2xl lg:rounded-3xl overflow-hidden h-[350px] sm:h-[500px] lg:h-full cursor-pointer border border-white/10'
            >
                <img className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out' src={image1} alt="Project Preview 1" />
                <div className='opacity-0 transition-opacity duration-300 group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4'>
                    <h2 className='uppercase text-xl sm:text-3xl lg:text-5xl font-[font1] border-2 py-2 px-6 sm:py-3 sm:px-8 text-white border-white rounded-full transition-transform duration-300 group-hover:scale-105'>Voir le projet</h2>
                </div>
            </div>
            <div 
                onClick={() => setSelectedProject({
                    title: title2 || 'Projet K72',
                    client: client2 || 'Client K72',
                    category: category2 || 'Campagne 360',
                    image: image2
                })}
                className='w-full lg:w-1/2 group transition-all duration-500 relative rounded-2xl lg:rounded-3xl overflow-hidden h-[350px] sm:h-[500px] lg:h-full cursor-pointer border border-white/10'
            >
                <img className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out' src={image2} alt="Project Preview 2" />
                <div className='opacity-0 transition-opacity duration-300 group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4'>
                    <h2 className='uppercase text-xl sm:text-3xl lg:text-5xl font-[font1] border-2 py-2 px-6 sm:py-3 sm:px-8 text-white border-white rounded-full transition-transform duration-300 group-hover:scale-105'>Voir le projet</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard

