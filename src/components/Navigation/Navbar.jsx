import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { NavbarColorContext, NavbarContext } from '../../context/NavContext'

const Navbar = () => {
    const [navOpen, setNavOpen] = useContext(NavbarContext)
    const [navColor] = useContext(NavbarColorContext)

    return (
        <nav className='z-40 flex fixed top-0 w-full items-start justify-between pointer-events-auto'>
            {/* Logo */}
            <div className='lg:p-6 p-4'>
                <Link to='/' className='inline-block lg:w-36 w-24 transition-opacity hover:opacity-80'>
                    <svg className='w-full transition-colors duration-300' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                        <path fill={navColor} fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
                </Link>
            </div>
            
            {/* Desktop QuickNav & Menu Toggle Button */}
            <div className='flex items-center gap-0'>
                <div className='hidden lg:flex items-center gap-2 pr-4'>
                    <Link 
                        to='/projects' 
                        className='group relative bg-black/80 hover:bg-black text-white px-5 py-3.5 font-[font2] text-xs uppercase tracking-widest border border-white/10 overflow-hidden transition-all duration-300'
                    >
                        <span className='bg-[#D3FD50] absolute inset-0 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0'></span>
                        <span className='relative z-10 group-hover:text-black transition-colors duration-300'>Projets (17)</span>
                    </Link>
                    <Link 
                        to='/agence' 
                        className='group relative bg-black/80 hover:bg-black text-white px-5 py-3.5 font-[font2] text-xs uppercase tracking-widest border border-white/10 overflow-hidden transition-all duration-300'
                    >
                        <span className='bg-[#D3FD50] absolute inset-0 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0'></span>
                        <span className='relative z-10 group-hover:text-black transition-colors duration-300'>Agence</span>
                    </Link>

                    <Link 
                        to='/blogue' 
                        className='group relative bg-black/80 hover:bg-black text-white px-5 py-3.5 font-[font2] text-xs uppercase tracking-widest border border-white/10 overflow-hidden transition-all duration-300'
                    >
                        <span className='bg-[#D3FD50] absolute inset-0 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0'></span>
                        <span className='relative z-10 group-hover:text-black transition-colors duration-300'>Blogue</span>
                    </Link>
                </div>

                <button 
                    onClick={() => setNavOpen(!navOpen)}
                    aria-label="Toggle navigation menu"
                    className='group relative lg:h-16 h-12 bg-black overflow-hidden lg:w-[16vw] w-44 flex items-center justify-between px-6 cursor-pointer transition-transform duration-300 active:scale-95 border-l border-white/10'
                >
                    {/* Accent Fill effect */}
                    <div className='bg-[#D3FD50] absolute top-0 left-0 w-full h-full transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out'></div>
                    
                    <span className='relative z-10 font-[font2] text-sm lg:text-base uppercase tracking-widest text-white group-hover:text-black transition-colors duration-300'>
                        Menu
                    </span>
                    
                    <div className='relative z-10 flex flex-col justify-center items-end gap-1.5'>
                        <div className="lg:w-8 w-6 h-0.5 bg-white group-hover:bg-black transition-colors duration-300"></div>
                        <div className="lg:w-5 w-4 h-0.5 bg-white group-hover:bg-black transition-colors duration-300"></div>
                    </div>
                </button>
            </div>
        </nav>
    )
}

export default Navbar

