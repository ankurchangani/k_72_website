import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LangContext } from '../../context/LangContext'

const HomeBottomText = () => {
    const bottomRef = useRef(null)
    const { t } = useContext(LangContext)

    // Live Montreal Time state
    const [montrealTime, setMontrealTime] = useState('')

    useEffect(() => {
        const updateClock = () => {
            const now = new Date()
            const timeString = now.toLocaleTimeString('en-US', {
                timeZone: 'America/Toronto',
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            })
            setMontrealTime(timeString)
        }
        updateClock()
        const timer = setInterval(updateClock, 1000)
        return () => clearInterval(timer)
    }, [])

    useGSAP(() => {
        gsap.fromTo(bottomRef.current, 
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 }
        )
    }, { scope: bottomRef })

    return (
        <div ref={bottomRef} className='font-[font2] relative w-full flex flex-col lg:flex-row items-center justify-between px-6 lg:px-16 pb-8 gap-8 z-10 pointer-events-auto'>
            {/* Paragraph Text */}
            <p className='max-w-xl text-xs sm:text-sm lg:text-base font-[font1] leading-relaxed text-white/90 text-center lg:text-left order-2 lg:order-1'>
                {t.heroDesc}
            </p>

            {/* Navigation CTA Buttons */}
            <div className='flex items-center gap-4 sm:gap-6 order-1 lg:order-2'>
                <Link 
                    to='/projects'
                    className='group border-2 border-white hover:border-[#D3FD50] hover:text-[#D3FD50] h-20 sm:h-28 lg:h-36 px-6 sm:px-10 flex items-center justify-center rounded-full uppercase transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg backdrop-blur-xs'
                >
                    <span className='text-3xl sm:text-5xl lg:text-[4vw] tracking-tight font-bold group-hover:tracking-wider transition-all duration-300'>
                        {t.projets}
                    </span>
                </Link>
                <Link 
                    to='/agence'
                    className='group border-2 border-white hover:border-[#D3FD50] hover:text-[#D3FD50] h-20 sm:h-28 lg:h-36 px-6 sm:px-10 flex items-center justify-center rounded-full uppercase transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg backdrop-blur-xs'
                >
                    <span className='text-3xl sm:text-5xl lg:text-[4vw] tracking-tight font-bold group-hover:tracking-wider transition-all duration-300'>
                        {t.agence}
                    </span>
                </Link>
            </div>

            {/* Live Montreal Clock Widget */}
            <div className='absolute right-6 lg:right-16 bottom-2 hidden sm:flex items-center gap-2 tracking-widest text-xs text-white/80 font-mono bg-black/40 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-xs'>
                <svg className='w-3.5 h-3.5 text-[#D3FD50] fill-current' viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
                <span>MONTREAL_{montrealTime || '22:30:24'}</span>
            </div>
        </div>
    )
}

export default HomeBottomText
