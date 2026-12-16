import { HomePage } from '../../support/pages/home.page'
import { ServeRest } from '../../support/api/serverest.api'
import { novoProduto } from '../../support/factories/usuario.factory'

describe('Front · Loja', () => {
  const home = new HomePage()

  it('encontra na loja um produto cadastrado pela API', () => {
    const produto = novoProduto()

    // Arrange pela API (rápido e estável), Act/Assert pela interface
    cy.tokenAdmin().then((token) => {
      ServeRest.criarProduto(produto, token).its('status').should('eq', 201)
    })

    cy.criarUsuarioViaApi(false).then((cliente) => {
      cy.visitarLogado(cliente, '/home')
      home.deveEstarNaLoja().pesquisarProduto(produto.nome)
      cy.contains('.card', produto.nome).should('be.visible')
    })
  })
})
