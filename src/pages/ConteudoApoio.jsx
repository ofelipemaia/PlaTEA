import { useEffect } from 'react'
import { Link } from 'react-router'
import ConteudosApoio from '../components/ConteudosApoio'
import { IconeSeta } from '../components/Icones'

export default function ConteudoApoio() {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title = 'Conteúdos de apoio | PlaTEA+'
    return () => {
      document.title = tituloAnterior
    }
  }, [])

  return (
    <div className="page-apoio">
      <nav className="breadcrumbs" aria-label="Caminho de navegação">
        <span className="breadcrumb-step">
          <Link to="/">Início</Link>
          <IconeSeta />
        </span>
        <span aria-current="page">Conteúdos de apoio</span>
      </nav>

      <ConteudosApoio />
    </div>
  )
}