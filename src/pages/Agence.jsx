import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const Agence = () => {
  const containerRef = useRef(null)
  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]

  useGSAP(() => {
    if (!imageDivRef.current || !containerRef.current) return

    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          let imageIndex
          if (self.progress < 1) {
            imageIndex = Math.floor(self.progress * imageArray.length)
          } else {
            imageIndex = imageArray.length - 1
          }
          if (imageRef.current) {
            imageRef.current.src = imageArray[imageIndex]
          }
        }
      }
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef} className='parent bg-black text-white min-h-[180vh] relative pt-24 lg:pt-36'>
      {/* Sticky Team Card */}
      <div 
        ref={imageDivRef} 
        className='sticky top-32 z-20 mx-auto overflow-hidden h-[300px] w-[220px] sm:h-[380px] sm:w-[280px] lg:h-[24vw] lg:w-[18vw] rounded-2xl lg:rounded-3xl shadow-2xl border border-white/10'
      >
        <img 
          ref={imageRef} 
          className='h-full object-cover w-full transition-all duration-300' 
          src={imageArray[0]} 
          alt="Team Member" 
        />
      </div>

      {/* Content Section */}
      <div className='relative font-[font2] z-10 -mt-24 sm:-mt-32 lg:-mt-44 px-4 sm:px-8 max-w-7xl mx-auto'>
        <div className='text-center my-12 lg:my-20'>
          <h1 className='text-[18vw] sm:text-[16vw] lg:text-[17vw] text-center uppercase leading-[0.85] font-bold tracking-tight text-white/95'>
            Soixan7e <br /> Douze
          </h1>
        </div>

        <div className='lg:pl-[35%] my-16 lg:my-28'>
          <p className='text-lg sm:text-2xl lg:text-4xl leading-relaxed lg:leading-snug font-[font1] text-white/90'>
            Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.
          </p>
        </div>

        {/* Agency Values Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-t border-white/15'>
          <div className='p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs'>
            <span className='text-[#D3FD50] font-[font2] text-sm uppercase tracking-widest'>01 / Vision</span>
            <h3 className='text-2xl font-[font2] uppercase mt-2 mb-4'>Sans Filtre</h3>
            <p className='font-[font1] text-sm text-white/70 leading-relaxed'>
              On dit ce qui doit être dit, et on fait ce qui doit être fait pour garantir l’impact maximal de votre marque.
            </p>
          </div>
          <div className='p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs'>
            <span className='text-[#D3FD50] font-[font2] text-sm uppercase tracking-widest'>02 / Esprit</span>
            <h3 className='text-2xl font-[font2] uppercase mt-2 mb-4'>L’Étincelle</h3>
            <p className='font-[font1] text-sm text-white/70 leading-relaxed'>
              Nous cherchons la friction créative qui suscite de véritables émotions et captive l’audience.
            </p>
          </div>
          <div className='p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs'>
            <span className='text-[#D3FD50] font-[font2] text-sm uppercase tracking-widest'>03 / Méthode</span>
            <h3 className='text-2xl font-[font2] uppercase mt-2 mb-4'>Long Terme</h3>
            <p className='font-[font1] text-sm text-white/70 leading-relaxed'>
              Chaque action est pensée pour nourrir la marque aujourd’hui, dans 5 mois et dans 5 ans.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Agence