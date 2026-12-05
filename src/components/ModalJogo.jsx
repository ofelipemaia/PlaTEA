import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import ResumoJogo from './ResumoJogo'

export default function ModalJogo({ jogo, aoFechar }) {
  const dialogoRef = useRef(null)

  useEffect(() => {
    const dialogo = dialogoRef.current
    if (dialogo && !dialogo.open) dialogo.showModal()
  }, [])

  const idTitulo = `modal-titulo-${jogo.id}`

  return (
    <dialog
      ref={dialogoRef}
      className="modal-jogo"
      aria-labelledby={idTitulo}
      onClose={aoFechar}
      onClick={(e) => {
        // clique no fundo escurecido fecha
        if (e.target === dialogoRef.current) aoFechar()
      }}
    >
      <div className="modal-jogo__corpo">
        <div className="modal-jogo__topo">
          <strong>Informações do jogo</strong>
          <button
            type="button"
            className="modal-jogo__x"
            onClick={aoFechar}
            aria-label="Fechar"
          >
            ×
          </button>
        </div>

        <div className="modal-jogo__conteudo">
          <div className="pagina-jogo pagina-jogo--modal">
            <ResumoJogo
              jogo={jogo}
              TituloTag="h2"
              idTitulo={idTitulo}
              mostrarAcesso={false}
            />
          </div>
        </div>

        <div className="modal-jogo__rodape">
          <button type="button" className="button button-secondary" onClick={aoFechar}>
            Fechar
          </button>
          <Link className="button" to={`/jogo/${jogo.id}`}>
            Ver informações completas
          </Link>
        </div>
      </div>
    </dialog>
  )
}