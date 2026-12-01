import { useState } from 'react'
import { Heart, Menu, X } from 'lucide-react'
import weddingData from '../data/weddingData'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#couple', label: 'Invitation' },
  { href: '#reception', label: 'Reception' },
  { href: '#dinner', label: 'Dinner' },
  { href: '#muhurtam', label: weddingData.events.find((event) => event.id === 'sumuhurtham').name },
  { href: '#venue', label: 'Venue' },
]

function FloatingNavigation() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="site-nav">
      <a className="site-nav__brand" href="#home" aria-label="Back to the beginning" onClick={closeMenu}>
        <Heart size={15} aria-hidden="true" /> {weddingData.couple.initials.groom}
        <span>✦</span> {weddingData.couple.initials.bride}
      </a>
      <button
        className="site-nav__toggle"
        type="button"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="site-nav-links"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={`site-nav__links ${open ? 'site-nav__links--open' : ''}`} id="site-nav-links" aria-label="Main navigation">
        <div className="site-nav__inner">
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default FloatingNavigation
