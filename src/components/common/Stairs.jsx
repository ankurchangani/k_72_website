import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Stairs = (props) => {
    const currentPath = useLocation().pathname
    const stairParentRef = useRef(null)
    const pageRef = useRef(null)

    useGSAP(() => {
        const parent = stairParentRef.current
        const stairs = parent?.querySelectorAll('.stair')
        const page = pageRef.current

        if (!parent || !stairs || !page) return

        const tl = gsap.timeline()

        tl.set(parent, {
            display: 'block',
            pointerEvents: 'auto'
        })

        tl.set(stairs, {
            height: '0%',
            y: '0%'
        })

        tl.to(stairs, {
            height: '100%',
            duration: 0.4,
            stagger: {
                amount: -0.15
            },
            ease: 'power3.inOut'
        })

        tl.to(stairs, {
            y: '100%',
            duration: 0.5,
            stagger: {
                amount: -0.2
            },
            ease: 'power4.inOut'
        })

        tl.fromTo(page, 
            { opacity: 0, scale: 1.05 },
            { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' },
            '-=0.3'
        )

        tl.set(parent, {
            display: 'none',
            pointerEvents: 'none'
        })

        tl.set(stairs, {
            y: '0%',
            height: '0%'
        })

    }, { dependencies: [currentPath], scope: stairParentRef })

    return (
        <div>
            <div ref={stairParentRef} className='h-screen w-full fixed z-30 top-0 left-0 hidden pointer-events-none'>
                <div className='h-full w-full flex'>
                    <div className='stair h-full w-1/5 bg-[#0e0e0e] border-r border-white/5'></div>
                    <div className='stair h-full w-1/5 bg-[#0e0e0e] border-r border-white/5'></div>
                    <div className='stair h-full w-1/5 bg-[#0e0e0e] border-r border-white/5'></div>
                    <div className='stair h-full w-1/5 bg-[#0e0e0e] border-r border-white/5'></div>
                    <div className='stair h-full w-1/5 bg-[#0e0e0e]'></div>
                </div>
            </div>
            <div ref={pageRef} className='min-h-screen w-full'>
                {props.children}
            </div>
        </div>
    )
}

export default Stairs