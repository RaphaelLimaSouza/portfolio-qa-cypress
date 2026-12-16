import { LoginPage } from '../../support/pages/login.page'
import { HomePage } from '../../support/pages/home.page'

describe('Front · Login', () => {
  const login = new LoginPage()
  const home = new HomePage()

  it('admin faz login e é levado à área administrativa', () => {
    cy.criarUsuarioViaApi(true).then((admin) => {
      login.visitar().entrar(admin.email, admin.password)
      home.deveEstarNaAreaAdmin(admin.nome)
    })
  })

  it('usuário comum faz login e é levado à loja', () => {
    cy.criarUsuarioViaApi(false).then((cliente) => {
      login.visitar().entrar(cliente.email, cliente.password)
      home.deveEstarNaLoja()
    })
  })

  it('exibe alerta com senha incorreta e permanece na tela de login', () => {
    cy.criarUsuarioViaApi(false).then((cliente) => {
      login.visitar().entrar(cliente.email, 'senha-errada').deveExibirAlerta('Email e/ou senha inválidos')
      cy.location('pathname').should('eq', '/login')
    })
  })

  it('faz logout e volta para o login', () => {
    cy.criarUsuarioViaApi(true).then((admin) => {
      login.visitar().entrar(admin.email, admin.password)
      home.deveEstarNaAreaAdmin(admin.nome).sair()
    })
  })
})
