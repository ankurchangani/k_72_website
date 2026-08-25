import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useContext, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LangContext } from '../../context/LangContext'
import { ModalContext, NavbarContext } from '../../context/NavContext'

const FullScreenNav = () => {
    const fullScreenRef = useRef(null)
    const stairsRef = useRef(null)
    const [navOpen, setNavOpen] = useContext(NavbarContext)
    const { lang, toggleLang, t } = useContext(LangContext)
    const { setContactOpen, setLegalModalContent } = useContext(ModalContext)
    const navigate = useNavigate()
    const isAnimatingRef = useRef(false)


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

    const menuItems = [
        {
            title: 'PROJETS',
            path: '/projects',
            marqueeText: t.toutVoir,
            type: 'link',
            img1: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg',
            img2: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg'
        },
        {
            title: 'AGENCE',
            path: '/agence',
            marqueeText: t.toutSavoir,
            type: 'link',
            img1: 'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
            img2: 'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg'
        },
        {
            title: 'CONTACT',
            path: '#contact',
            marqueeText: t.envoyerFax,
            type: 'contact',
            img1: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg',
            img2: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg'
        },
        {
            title: 'BLOGUE',
            path: '/blogue',
            marqueeText: t.lireArticles,
            type: 'link',
            img1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
            img2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
        }
    ]

    useGSAP(() => {
        const navContainer = fullScreenRef.current
        const stairs = stairsRef.current?.querySelectorAll('.stair-col')
        const items = navContainer?.querySelectorAll('.nav-item')
        const navHeader = navContainer?.querySelector('.nav-header')
        const navFooter = navContainer?.querySelector('.nav-footer')
        const marqueeOverlays = navContainer?.querySelectorAll('.moveLink')

        if (!navContainer || !stairs || !items) return

        if (navOpen) {
            isAnimatingRef.current = true
            gsap.killTweensOf([navContainer, stairs, items, navHeader, navFooter, marqueeOverlays])

            navContainer.classList.remove('nav-closed', 'nav-closing')
            navContainer.classList.add('nav-open')

            const tl = gsap.timeline({
                onComplete: () => {
                    isAnimatingRef.current = false
                }
            })

            tl.set(stairs, { height: '0%', top: 0 })
            tl.set(items, { opacity: 0, rotateX: 75, y: 50, transformOrigin: '50% 0%' })
            tl.set(navHeader, { opacity: 0, y: -30 })
            tl.set(navFooter, { opacity: 0, y: 20 })

            tl.to(stairs, {
                height: '100%',
                duration: 0.45,
                stagger: { amount: 0.12 },
                ease: 'power4.inOut'
            })

            tl.to(navHeader, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, '-=0.2')

            tl.to(items, {
                opacity: 1,
                rotateX: 0,
                y: 0,
                duration: 0.4,
                stagger: 0.06,
                ease: 'power3.out'
            }, '-=0.15')

            tl.to(navFooter, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, '-=0.2')

        } else {
            if (!navContainer.classList.contains('nav-open') && !isAnimatingRef.current) {
                navContainer.classList.remove('nav-open', 'nav-closing')
                navContainer.classList.add('nav-closed')
                gsap.set([items, navHeader, navFooter], { opacity: 0 })
                return
            }

            isAnimatingRef.current = true
            navContainer.classList.add('nav-closing')

            gsap.killTweensOf([navContainer, stairs, items, navHeader, navFooter, marqueeOverlays])
            gsap.set(marqueeOverlays, { opacity: 0, pointerEvents: 'none' })

            const tl = gsap.timeline({
                onComplete: () => {
                    navContainer.classList.remove('nav-open', 'nav-closing')
                    navContainer.classList.add('nav-closed')
                    gsap.set([items, navHeader, navFooter], { opacity: 0 })
                    isAnimatingRef.current = false
                }
            })

            tl.to(items, {
                opacity: 0,
                rotateX: -45,
                y: -30,
                duration: 0.2,
                stagger: 0.02,
                ease: 'power2.in'
            })

            tl.to([navHeader, navFooter], { opacity: 0, y: -15, duration: 0.15 }, '-=0.1')

            tl.to(stairs, {
                height: '0%',
                duration: 0.35,
                stagger: { amount: 0.1, from: 'end' },
                ease: 'power4.inOut'
            }, '-=0.08')
        }
    }, { dependencies: [navOpen], scope: fullScreenRef })


    const handleItemClick = (item) => {
        if (isAnimatingRef.current) return

        if (item.type === 'contact') {
            setNavOpen(false)
            setContactOpen(true)
            return
        }

        setNavOpen(false)
        setTimeout(() => {
            navigate(item.path)
        }, 400)
    }

    const openLegal = (title, contentKey) => {
        setLegalModalContent({ title, contentKey })
    }

    return (
        <div
            ref={fullScreenRef}
            id='fullscreennav'
            className='fullscreennav nav-closed hidden fixed inset-0 w-full h-screen text-white overflow-hidden z-50 pointer-events-none'
        >
            {/* Stair columns background overlay */}
            <div ref={stairsRef} className='h-screen w-full fixed inset-0 pointer-events-none z-0'>
                <div className='h-full w-full flex'>
                    <div className='stair-col h-full w-1/5 bg-[#000000] border-r border-white/10'></div>
                    <div className='stair-col h-full w-1/5 bg-[#000000] border-r border-white/10'></div>
                    <div className='stair-col h-full w-1/5 bg-[#000000] border-r border-white/10'></div>
                    <div className='stair-col h-full w-1/5 bg-[#000000] border-r border-white/10'></div>
                    <div className='stair-col h-full w-1/5 bg-[#000000]'></div>
                </div>
            </div>

            {/* Menu Content Container */}
            <div className='relative z-10 h-full flex flex-col justify-between p-4 lg:p-8 perspective-1000'>
                {/* Header Bar */}
                <div className="nav-header flex w-full justify-between items-center lg:px-4 pt-2">
                    {/* Left: Logo & Language Switcher */}
                    <div className='flex items-center gap-6'>
                        <Link
                            to='/'
                            onClick={() => { setNavOpen(false); navigate('/') }}
                            className='lg:w-36 w-24 hover:opacity-80 transition-opacity'
                        >
                            <svg className='w-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                                <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                            </svg>
                        </Link>

                        {/* Language Switcher */}
                        <div className='font-[font2] text-sm uppercase tracking-widest flex items-center gap-1.5'>
                            <button
                                onClick={() => toggleLang('fr')}
                                className={`cursor-pointer transition-colors ${lang === 'fr' ? 'text-white font-bold underline underline-offset-4' : 'text-white/40 hover:text-white'}`}
                            >
                                FR
                            </button>
                            <span className='text-white/40'>/</span>
                            <button
                                onClick={() => toggleLang('en')}
                                className={`cursor-pointer transition-colors ${lang === 'en' ? 'text-white font-bold underline underline-offset-4' : 'text-white/40 hover:text-white'}`}
                            >
                                EN
                            </button>
                        </div>
                    </div>

                    {/* Right: Giant Close Button */}
                    <button
                        onClick={() => setNavOpen(false)}
                        aria-label="Close menu"
                        className='group relative w-12 h-12 lg:w-20 lg:h-20 flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-90'
                    >
                        <div className='w-10 lg:w-16 h-0.5 bg-white rotate-45 absolute transition-transform duration-300 group-hover:rotate-90 group-hover:bg-[#D3FD50]'></div>
                        <div className='w-10 lg:w-16 h-0.5 bg-white -rotate-45 absolute transition-transform duration-300 group-hover:rotate-0 group-hover:bg-[#D3FD50]'></div>
                    </button>
                </div>

                {/* Main Navigation Links */}
                <div className='flex flex-col justify-center my-auto py-2 lg:py-6'>
                    {menuItems.map((item, idx) => (
                        <div
                            key={idx}
                            onClick={() => handleItemClick(item)}
                            className='nav-item link group relative border-t border-white/20 last:border-b border-white/20 cursor-pointer overflow-hidden py-4 lg:py-8'
                        >
                            <h2 className='font-[font2] text-5xl sm:text-7xl lg:text-[7.5vw] text-center uppercase tracking-tight font-bold text-white transition-transform duration-300 group-hover:-translate-y-2 group-hover:text-[#D3FD50]'>
                                {item.title}
                            </h2>

                            {/* Ticker marquee hover overlay */}
                            <div className='moveLink absolute inset-0 text-black flex items-center bg-[#D3FD50] z-10 pointer-events-none'>
                                <div className='moveX flex items-center shrink-0 gap-8 whitespace-nowrap px-6'>
                                    <span className='font-[font2] text-4xl lg:text-[6vw] uppercase font-bold tracking-tight'>
                                        {item.marqueeText}
                                    </span>
                                    <img className='h-12 lg:h-28 w-28 lg:w-56 rounded-full object-cover shadow-xl border border-black/10' src={item.img1} alt="" />
                                    <span className='font-[font2] text-4xl lg:text-[6vw] uppercase font-bold tracking-tight'>
                                        {item.marqueeText}
                                    </span>
                                    <img className='h-12 lg:h-28 w-28 lg:w-56 rounded-full object-cover shadow-xl border border-black/10' src={item.img2} alt="" />
                                </div>
                                <div className='moveX flex items-center shrink-0 gap-8 whitespace-nowrap px-6'>
                                    <span className='font-[font2] text-4xl lg:text-[6vw] uppercase font-bold tracking-tight'>
                                        {item.marqueeText}
                                    </span>
                                    <img className='h-12 lg:h-28 w-28 lg:w-56 rounded-full object-cover shadow-xl border border-black/10' src={item.img1} alt="" />
                                    <span className='font-[font2] text-4xl lg:text-[6vw] uppercase font-bold tracking-tight'>
                                        {item.marqueeText}
                                    </span>
                                    <img className='h-12 lg:h-28 w-28 lg:w-56 rounded-full object-cover shadow-xl border border-black/10' src={item.img2} alt="" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Bar matching official k72 screenshot */}
                <div className='nav-footer flex flex-col md:flex-row justify-between items-center gap-4 text-xs lg:text-sm font-[font2] text-white/90 lg:px-4 py-2 border-t border-white/10'>
                    {/* Live Clock */}
                    <div className='flex items-center gap-2 tracking-widest text-white/90 shrink-0 font-mono'>
                        <svg className='w-4 h-4 text-white fill-current' viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                        </svg>
                        <span>MONTREAL_{montrealTime || '04:23:12'}</span>
                    </div>

                    {/* Legal Links */}
                    <div className='flex flex-wrap items-center justify-center gap-4 lg:gap-8 text-[11px] lg:text-xs text-white/70 uppercase tracking-wider'>
                        <button onClick={() => openLegal('Politique de Confidentialité', 'politique')} className='hover:text-[#D3FD50] cursor-pointer transition-colors'>
                            {t.politiqueConf}
                        </button>
                        <button onClick={() => openLegal('Avis de Confidentialité', 'avis')} className='hover:text-[#D3FD50] cursor-pointer transition-colors'>
                            {t.avisConf}
                        </button>
                        <button onClick={() => openLegal('Rapport Éthique', 'ethique')} className='hover:text-[#D3FD50] cursor-pointer transition-colors'>
                            {t.rapportEthique}
                        </button>
                        <button onClick={() => openLegal('Options de Consentement', 'consentement')} className='hover:text-[#D3FD50] cursor-pointer transition-colors'>
                            {t.optionsConsent}
                        </button>
                    </div>

                    {/* Social Badges */}
                    <div className='flex items-center gap-2 shrink-0 font-[font2] text-xs font-bold'>
                        {['FB', 'IG', 'IN', 'BE'].map((social, idx) => (
                            <a
                                key={idx}
                                href={`https://${social === 'FB' ? 'facebook.com/K72.ca' : social === 'IG' ? 'instagram.com/k72_creation' : social === 'IN' ? 'linkedin.com/company/k72' : 'behance.net/agenceK72'}`}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='w-8 h-8 rounded-full border border-white/40 flex items-center justify-center hover:bg-[#D3FD50] hover:text-black hover:border-[#D3FD50] transition-all duration-300'
                            >
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FullScreenNav

