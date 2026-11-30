import { ehValorPadrao } from './filtros'

export const semPadrao = (lista) => lista.filter((valor) => !ehValorPadrao(valor))

export function listaOuNaoInformado(lista) {
  const valores = semPadrao(lista)
  return valores.length > 0 ? valores.join(', ') : 'Não informado'
}

export const temLink = (valor) => /^https?:\/\//.test(valor)