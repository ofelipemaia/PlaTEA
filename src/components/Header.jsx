import { Link, NavLink } from 'react-router'
import { urlPublica } from '../utils/urlPublica'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="PlaTEA+, início">
          <img className="brand-mark" src={urlPublica('assets/logo.svg')} alt="" />
          PlaTEA+
        </Link>

        <nav className="main-nav" aria-label="Navegação principal">
          <NavLink to="/resultados">Pesquisar</NavLink>
          <NavLink to="/conteudo-apoio">Conteúdos de apoio</NavLink>
          <Link to="/#sobre">Sobre</Link>
        </nav>
      </div>
    </header>
  )
}