import { urlPublica } from '../utils/urlPublica'

// Marca do PlaTEA+ (ícone + nome). O tamanho vem do contexto onde ela é usada.
export default function Logo() {
  return (
    <span className="logo">
      <img className="brand-mark" src={urlPublica('assets/logo.svg')} alt="" />
      <span>PlaTEA+</span>
    </span>
  )
}