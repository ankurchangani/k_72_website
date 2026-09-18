import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottomText from '../components/home/HomeBottomText'

const Home = () => {
  return (
    <div className='text-white min-h-screen w-full relative overflow-hidden bg-black'>
      {/* Background Video */}
      <div className='h-screen w-full fixed inset-0 z-0'>
        <Video />
        <div className='absolute inset-0 bg-black/45 backdrop-brightness-90 z-1'></div>
      </div>

      {/* Hero Content */}
      <div className='min-h-screen w-full relative z-10 flex flex-col justify-between pt-12 pb-6 overflow-hidden pointer-events-none'>
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home