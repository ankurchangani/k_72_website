import { Route, Routes } from 'react-router-dom'
import ContactModal from './components/common/ContactModal'

import LegalModal from './components/common/LegalModal'
import FullScreenNav from './components/Navigation/FullScreenNav'
import Navbar from './components/Navigation/Navbar'
import ProjectDetailModal from './components/projects/ProjectDetailModal'
import Agence from './pages/Agence'
import Blogue from './pages/Blogue'
import Home from './pages/Home'
import Projects from './pages/Projects'

const App = () => {
  return (
    <div className='overflow-x-hidden bg-black text-white min-h-screen'>
      <Navbar />
      <FullScreenNav />
      <ContactModal />
      <LegalModal />
      <ProjectDetailModal />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/blogue' element={<Blogue />} />
        <Route path='/contact' element={<Home />} />
      </Routes>
    </div>
  )
}

export default App