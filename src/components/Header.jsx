import { useEffect, useRef, useState } from 'react'
import { sections } from '../data/portfolio'
import { Icon } from './Icons'

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    function update() { setScrolled(window.scrollY > 0) }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  function handleKey(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }
  return <header className={scrolled ? 'navbar scrolled' : 'navbar'}><div className="shell header" onKeyDown={handleKey} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <a className="brand" href="#inicio" aria-label="Juan Acosta, inicio">JA<span>.</span></a>
    <button ref={toggle} className="menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
    <nav id="nav" aria-label="Navegación principal" className={open ? 'open' : ''}>
      {sections.map(({ id, name }) => <a key={id} href={'#' + id} onClick={() => {
        setOpen(false)
        document.getElementById(id)?.focus({ preventScroll: true })
      }}>{name}</a>)}
    </nav>
  </div></header>
}
