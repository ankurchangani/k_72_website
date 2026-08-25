import { useContext } from 'react'
import { ModalContext } from '../../context/NavContext'

const LegalModal = () => {
    const { legalModalContent, setLegalModalContent } = useContext(ModalContext)

    if (!legalModalContent) return null

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 text-white animate-fadeIn'>
            <div className='relative w-full max-w-3xl bg-[#0e0e0e] border border-white/20 rounded-3xl p-6 sm:p-10 overflow-y-auto max-h-[85vh] shadow-2xl'>
                {/* Close Button */}
                <button 
                    onClick={() => setLegalModalContent(null)}
                    className='absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D3FD50] hover:text-black hover:border-[#D3FD50] transition-all duration-300 cursor-pointer font-bold'
                >
                    ✕
                </button>

                <span className='text-[#D3FD50] font-[font2] text-xs uppercase tracking-widest'>Document Légal — K72</span>
                <h2 className='text-3xl sm:text-4xl font-[font2] uppercase tracking-tight font-bold mt-2 mb-6'>
                    {legalModalContent.title}
                </h2>

                <div className='font-[font1] text-white/80 space-y-4 leading-relaxed text-sm sm:text-base border-t border-white/10 pt-6'>
                    <p>
                        Chez K72, la protection de vos renseignements personnels et la transparence de nos pratiques éthiques sont primordiales.
                    </p>
                    <p>
                        Conformément à la Loi 25 du Québec et aux normes éthiques canadiennes, toutes les informations collectées lors de votre navigation sur k72.ca sont traitées avec la plus stricte confidentialité et conservées de manière sécurisée.
                    </p>
                    <p>
                        Pour exercer vos droits d’accès, de rectification ou de retrait de consentement, veuillez contacter notre responsable de la protection des renseignements personnels à <a href="mailto:privacy@k72.ca" className='text-[#D3FD50] underline'>privacy@k72.ca</a>.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LegalModal
