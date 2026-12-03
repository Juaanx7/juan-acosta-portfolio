import { createRoot } from 'react-dom/client'
import { useLayoutEffect, useRef } from 'react'
import Greeting from './components/Greeting'
import useScrollReveals from './useScrollReveals'
import Header from './components/Header'
import Projects from './components/Projects'
import { Icon, Socials } from './components/Icons'
import { copy, links, sections, photos, technologies } from './data/portfolio'
import './styles/site.scss'

function Hero() {
  return <section className="hero" aria-labelledby="name">
    <div className="hero-heading"><Greeting greeting={copy.greeting} name={copy.name}/><p className="role">{copy.role}</p></div>
    <img className="portrait" src={import.meta.env.BASE_URL + 'images/juan-acosta.png'} width="1145" height="1374" alt="Retrato pixel art de Juan Acosta" fetchPriority="high"/>
    <div className="hero-intro"><p>{copy.intro}</p><div className="actions"><a className="primary" href="#proyectos">Ver proyectos</a><a className="secondary" href="#contacto">Contactar <Icon name="arrow"/></a></div>
    <div className="socials"><Socials/></div></div>
  </section>
}

function About() {
  return <><div className="reading" data-reveal>{copy.about.map(p => <p key={p}>{p}</p>)}</div>
  <div data-reveal><h3 className="tools-heading">Tecnologías</h3><dl className="tools">{Object.entries(technologies).map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items.join(' · ')}</dd></div>)}</dl></div></>
}

function Photography() {
  return <><p className="reading">{copy.photography}</p><div className="photos">{photos.map(photo => <figure key={photo.theme} data-reveal>
    {photo.src ? <img
      src={import.meta.env.BASE_URL + photo.src}
      alt={photo.alt}
      width="480" height="360"
      loading="lazy" decoding="async"
      style={{ objectPosition: photo.objectPosition }}
    /> : <div className="photo-space" aria-hidden="true"><Icon name="photo"/></div>}
    <figcaption>{photo.theme}</figcaption>
  </figure>)}</div><div className="actions">{links.photography && <a href={links.photography} target="_blank" rel="noopener noreferrer">Ver mi web de fotografía</a>}<Socials names={['instagram']}/></div></>
}

function Contact() {
  return <div data-reveal><p>{copy.contact}</p><div className="actions">{links.email && <a className="primary" href={'mailto:' + links.email}>Escribime por correo</a>}<Socials/></div></div>
}

function App() {
  const main = useRef(null)
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])
  useScrollReveals(main)
  const content = [<Projects/>, <About/>, <Photography/>, <Contact/>]
  return <div id="inicio"><a className="skip" href="#contenido">Saltar al contenido</a><Header/><main className="shell" id="contenido" ref={main}><Hero/>
    {sections.map(({ id, label, title }, i) => <section className="section" id={id} key={id} aria-labelledby={id + '-title'} tabIndex="-1">
      <div data-reveal><p className="label">{label}</p><h2 id={id + '-title'}>{title}</h2></div>{content[i]}
    </section>)}</main><footer className="shell">{copy.footer}</footer></div>
}

createRoot(document.getElementById('root')).render(<App/>)
