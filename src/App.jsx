import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import ProjectGrid from './components/ProjectGrid.jsx'

const THEME_KEY = 'portfolio_dark_mode'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'true'
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    try {
      localStorage.setItem(THEME_KEY, String(darkMode))
    } catch {
      // Ignore storage restrictions
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100">
      <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((prev) => !prev)} />
      <main>
        <ProjectGrid />
      </main>
    </div>
  )
}

export default App
