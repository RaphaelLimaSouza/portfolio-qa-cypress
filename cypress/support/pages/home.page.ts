export class HomePage {
  deveEstarNaAreaAdmin(nome: string): this {
    cy.location('pathname').should('eq', '/admin/home')
    cy.contains('h1', `Bem Vindo ${nome}`).should('be.visible')
    return this
  }

  deveEstarNaLoja(): this {
    cy.location('pathname').should('eq', '/home')
    cy.contains('h1', 'Serverest Store').should('be.visible')
    return this
  }

  pesquisarProduto(termo: string): this {
    cy.get('[data-testid="pesquisar"]').clear().type(termo)
    cy.get('[data-testid="botaoPesquisar"]').click()
    return this
  }

  sair(): this {
    cy.get('[data-testid="logout"]').click()
    cy.location('pathname').should('eq', '/login')
    return this
  }
}
