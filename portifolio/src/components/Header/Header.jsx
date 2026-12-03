import { useState } from 'react'
import Icone from '../Icone/Icone.jsx'

function Header({ usuario }) {
    const [menuAberto, setMenuAberto] = useState(false)
    const [secaoAtiva, setSecaoAtiva] = useState(() => window.location.hash)

    function fecharMenu() {
        setMenuAberto(false)
    }

    function selecionarSecao(secao) {
        setSecaoAtiva(`#${secao}`)
        fecharMenu()
    }

    return (
        <header className="cabecalho">
            <div className="container cabecalho__linha">
                <a className="logo" href="#topo">
                    ~/{usuario}
                    <span>_</span>
                </a>

                <button
                  type="button"
                  className="menu-botao"
                  onClick={() => setMenuAberto(!menuAberto)}
                  aria-expanded={menuAberto}
                  aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
                >
                    <Icone nome={menuAberto ? 'fechar' : 'menu'} />
                </button>

                <nav className={menuAberto ? 'menu menu--aberto' : 'menu'}>
                    <a
                      className={secaoAtiva === '#sobre' ? 'menu__link menu__link--ativo' : 'menu__link'}
                      href="#sobre"
                      onClick={() => selecionarSecao('sobre')}
                      aria-current={secaoAtiva === '#sobre' ? 'location' : undefined}
                    >
                        Sobre
                    </a>
                    <a
                      className={secaoAtiva === '#projetos' ? 'menu__link menu__link--ativo' : 'menu__link'}
                      href="#projetos"
                      onClick={() => selecionarSecao('projetos')}
                      aria-current={secaoAtiva === '#projetos' ? 'location' : undefined}
                    >
                        Projetos
                    </a>
                    <a
                      className={secaoAtiva === '#contato' ? 'menu__link menu__link--ativo' : 'menu__link'}
                      href="#contato"
                      onClick={() => selecionarSecao('contato')}
                      aria-current={secaoAtiva === '#contato' ? 'location' : undefined}
                    >
                        Contato
                    </a>
                </nav>

            </div>
        </header>
    )
}

export default Header