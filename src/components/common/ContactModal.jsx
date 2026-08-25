import { useContext } from 'react'
import { ModalContext } from '../../context/NavContext'

const ContactModal = () => {
    const { contactOpen, setContactOpen } = useContext(ModalContext)

    if (!contactOpen) return null

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 text-white animate-fadeIn'>
            <div className='relative w-full max-w-4xl bg-[#0e0e0e] border border-white/20 rounded-3xl p-6 sm:p-12 overflow-y-auto max-h-[90vh] shadow-2xl'>
                {/* Close Button */}
                <button 
                    onClick={() => setContactOpen(false)}
                    className='absolute top-6 right-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D3FD50] hover:text-black hover:border-[#D3FD50] transition-all duration-300 cursor-pointer font-bold'
                >
                    ✕
                </button>

                <span className='text-[#D3FD50] font-[font2] text-sm uppercase tracking-widest'>Contact — K72</span>
                <h2 className='text-4xl sm:text-6xl font-[font2] uppercase tracking-tight font-bold mt-2 mb-6'>
                    Discutons de votre projet
                </h2>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/10 pt-8'>
                    {/* Office Details */}
                    <div>
                        <h3 className='text-xl font-[font2] uppercase text-[#D3FD50] mb-3'>Montréal Office</h3>
                        <p className='font-[font1] text-white/80 leading-relaxed text-sm sm:text-base'>
                            5333, avenue Casgrain, bureau 1201<br />
                            Montréal (Québec) H2T 1X3<br />
                            Canada
                        </p>

                        <div className='mt-6 space-y-2 font-[font2] text-sm'>
                            <p><span className='text-white/40'>TÉLÉPHONE:</span> <a href="tel:5148421072" className='hover:text-[#D3FD50] transition-colors'>+1 514 842-1072</a></p>
                            <p><span className='text-white/40'>COURRIEL:</span> <a href="mailto:info@k72.ca" className='hover:text-[#D3FD50] transition-colors'>info@k72.ca</a></p>
                            <p><span className='text-white/40'>FAX:</span> <span className='text-white/60'>Non disponible (envoyez un courriel 😉)</span></p>
                        </div>
                    </div>

                    {/* Quick Inquiry Form */}
                    <form onSubmit={(e) => { e.preventDefault(); alert('Message envoyé avec succès! / Message sent!'); setContactOpen(false) }} className='flex flex-col gap-4'>
                        <div>
                            <label className='block font-[font2] text-xs uppercase tracking-widest text-white/60 mb-1'>Nom Complet</label>
                            <input required type="text" placeholder="Votre nom / Your name" className='w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D3FD50] transition-colors' />
                        </div>
                        <div>
                            <label className='block font-[font2] text-xs uppercase tracking-widest text-white/60 mb-1'>Courriel</label>
                            <input required type="email" placeholder="nom@compagnie.com" className='w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D3FD50] transition-colors' />
                        </div>
                        <div>
                            <label className='block font-[font2] text-xs uppercase tracking-widest text-white/60 mb-1'>Message</label>
                            <textarea required rows={4} placeholder="Parlez-nous de vos objectifs..." className='w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D3FD50] transition-colors resize-none'></textarea>
                        </div>
                        <button type="submit" className='mt-2 bg-[#D3FD50] text-black font-[font2] uppercase font-bold py-3.5 px-8 rounded-full hover:bg-white transition-colors duration-300 cursor-pointer tracking-wider'>
                            Envoyer le message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ContactModal
