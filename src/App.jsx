import { useState } from 'react'
import Dashboard from './components/Dashboard.jsx'
import Presentation from './components/Presentation.jsx'

export default function App() {
  const [view, setView] = useState('dashboard') // 'dashboard' | 'presentation'
  const [startSlide, setStartSlide] = useState(0)

  const goToPresentation = (slide = 0) => {
    setStartSlide(slide)
    setView('presentation')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const goToDashboard = () => {
    setView('dashboard')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  if (view === 'presentation') {
    return <Presentation initialSlide={startSlide} onExit={goToDashboard} />
  }
  return <Dashboard onStart={goToPresentation} />
}
