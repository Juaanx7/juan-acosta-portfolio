import { links } from '../data/portfolio'

export function Icon({ name }) {
  const shapes = {
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m4 0v-7m0 3c0-4 6-4 6 0v4"/><circle cx="7" cy="7" r=".7" fill="currentColor"/></>,
    github: <path d="M9 21c-4 1-4-2-6-2m12 3v-4c0-1-.3-2-1-2 4-.4 7-2 7-6 0-1.6-.6-3-1.6-4 .3-1 .3-2.4-.2-3.5-2 .1-3.2 1-4.1 1.6a15 15 0 0 0-6.2 0C7.8 3.4 6.6 2.6 4.6 2.5 4.1 3.6 4.1 5 4.4 6 3.4 7 3 8.4 3 10c0 4 2.8 5.6 7 6-.7.5-1 1.3-1 2v4"/>,
    arrow: <path d="M5 19 19 5M6 5h13v13"/>,
    menu: <path d="M3 7h18M3 12h18M3 17h18"/>,
    close: <path d="m5 5 14 14M19 5 5 19"/>,
    photo: <><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="9" r="1.4"/><path d="m3 18 6-6 4 4 3-4 6 6"/></>
  }
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>
}

export function Socials({ names = ['github', 'linkedin'] }) {
  const labels = { github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram de fotografía de Juan Acosta' }
  return names.filter(name => links[name]).map(name => <a className="social" key={name} href={links[name]} aria-label={labels[name]} target="_blank" rel="noopener noreferrer"><Icon name={name}/></a>)
}
