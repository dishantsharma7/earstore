import { useState, useEffect } from 'react'
import { ReactLenis } from 'lenis/react'
import TextSection from './components/TextSection'
import CardSection from './components/CardSection'
import BlockSection from './components/BlockSection'
import PathSection from './components/PathSection'
import CasesSection from './components/CasesSection'
import HoldRevealSection from './components/HoldRevealSection'
import FooterSection from './components/FooterSection'
import './App.css'

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved === 'dark'
  })

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  return (
    <ReactLenis root>
      <button 
        onClick={() => setIsDark(!isDark)}
        className="theme-toggle"
        aria-label="Toggle Dark Mode"
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
        )}
      </button>
      <main>
        <TextSection />
        <CardSection />
        <BlockSection />
        <PathSection />
        <CasesSection />
        <HoldRevealSection />
        <FooterSection />
      </main>
    </ReactLenis>
  )
}

export default App
