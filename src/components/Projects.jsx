import { useState } from 'react'
import { featured, additional } from '../data/portfolio'
import { Icon } from './Icons'

function Preview({ project }) {
  if (project.image) return <img
    className="preview"
    src={import.meta.env.BASE_URL + project.image}
    alt={project.alt}
    width={project.imageWidth}
    height={project.imageHeight}
    loading="lazy"
  />
  return <div className={'preview placeholder ' + project.id} aria-label={'Espacio para una captura de ' + project.title} role="img">
    <div className="wireframe" aria-hidden="true"><div className="wirebar"><i/><i/><i/></div>
      <div className="wirebody">{project.id === 'coopeweb' ? <><div className="wireside"/><div className="wirecols">{[0,1,2,3].map(n => <i key={n}/>)}</div></> : <div className="wiregallery"><Icon name="photo"/><div><i/><i/><i/></div></div>}</div>
    </div>
  </div>
}

function ProjectLinks({ project }) {
  return <>
    {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Ver demo</a>}
    {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer">Ver código</a>}
  </>
}

function Featured({ project }) {
  const [open, setOpen] = useState(false)
  const detailsId = project.id + '-detalle'
  return <article className="feature" data-reveal>
    <Preview project={project}/>
    <div className="feature-copy">
      <p className="label">{project.category}</p><h3>{project.title}</h3>
      <p>{project.description}</p><p className="tech">{project.tech.join(' · ')}</p>
      {project.accessNote && <p className="tech">{project.accessNote}</p>}
      <div className="actions"><button className="detail-button" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(!open)}>{open ? 'Cerrar detalle' : 'Ver detalle'} <span aria-hidden="true">{open ? '−' : '+'}</span></button>
      <ProjectLinks project={project}/></div>
    </div>
    <div className="details" id={detailsId} hidden={!open}>{project.details.map(([title, body]) => <div key={title}><h4>{title}</h4>{Array.isArray(body) ? <ul>{body.map(item => <li key={item}>{item}</li>)}</ul> : <p>{body}</p>}</div>)}</div>
  </article>
}

export default function Projects() {
  return <>{featured.map(project => <Featured key={project.id} project={project}/>)}<div className="secondary-projects">{additional.map(project => <article key={project.title} data-reveal>
    <p className="label">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><p className="tech">{project.tech.join(' · ')}</p>
    <div className="actions"><ProjectLinks project={project}/></div>
  </article>)}</div></>
}
