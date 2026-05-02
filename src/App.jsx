import { useState, useRef } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import PageWrapper from './components/PageWrapper'
import Home from './pages/Home'
import Prices from './pages/Prices'
import Products from './pages/Products'
import AboutUs from './pages/AboutUs'

const pages = {
  home: Home,
  prices: Prices,
  products: Products,
  about: AboutUs,
}

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const wrapperRef = useRef(null)

  const navigate = (page) => {
    if (page === activePage) return
    setActivePage(page)
    setMenuOpen(false)
  }

  const ActivePage = pages[activePage]

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white">
      {/* Navbar */}
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} activePage={activePage} />

      {/* Body: sidebar + content */}
      <div className="flex flex-1 overflow-hidden relative">
        <PageWrapper key={activePage} wrapperRef={wrapperRef}>
          <ActivePage navigate={navigate} />
        </PageWrapper>

        {/* Right sidebar */}
        <Sidebar activePage={activePage} navigate={navigate} />
      </div>

      {/* Mobile overlay menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {Object.keys(pages).map((page) => (
          <button
            key={page}
            onClick={() => navigate(page)}
            className={`font-display text-4xl font-bold tracking-tight transition-colors duration-200 ${
              activePage === page ? 'text-white' : 'text-white/40 hover:text-white/70'
            }`}
          >
            {page === 'about' ? 'About Us' : page.charAt(0).toUpperCase() + page.slice(1)}
          </button>
        ))}
      </div>
    </div>
  )
}