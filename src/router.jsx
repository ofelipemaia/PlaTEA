import { createHashRouter } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Resultados from './pages/Resultados'
import Jogo from './pages/Jogo'
import ConteudoApoio from './pages/ConteudoApoio'
import Conteudo from './pages/Conteudo'

// dentro de children:

export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'resultados', element: <Resultados /> },
      { path: 'jogo/:id', element: <Jogo /> },
      { path: 'conteudo-apoio', element: <ConteudoApoio /> },
      { path: 'conteudos/:id', element: <Conteudo /> },
    ],
  },
])