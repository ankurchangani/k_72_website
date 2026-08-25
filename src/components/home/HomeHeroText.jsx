import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import Video from './Video'

const HomeHeroText = () => {
    const heroRef = useRef(null)

    useGSAP(() => {
        const lines = heroRef.current?.querySelectorAll('.hero-line')
        if (!lines) return

        gsap.fromTo(lines, 
            { opacity: 0, y: 60, rotateX: 30 },
            { opacity: 1, y: 0, rotateX: 0, duration: 1.2, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
        )
    }, { scope: heroRef })

    return (
        <div ref={heroRef} className='font-[font1] mt-32 lg:mt-16 text-center select-none perspective-1000 pointer-events-auto'>
            <div className='hero-line text-[11vw] lg:text-[9.5vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw] tracking-tight'>
                L’étincelle
            </div>
            <div className='hero-line text-[11vw] lg:text-[9.5vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw] tracking-tight gap-2 lg:gap-4'>
                <span>qui</span>
                <div className='h-[8vw] lg:h-[7vw] w-[18vw] lg:w-[16vw] rounded-full overflow-hidden inline-block shadow-2xl border border-white/20 transform hover:scale-105 transition-transform duration-300'>
                    <Video />
                </div>
                <span>génère</span>
            </div>
            <div className='hero-line text-[11vw] lg:text-[9.5vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw] tracking-tight'>
                la créativité
            </div>
        </div>
    )
}

export default HomeHeroText