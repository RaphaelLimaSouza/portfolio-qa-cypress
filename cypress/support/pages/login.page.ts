/** Page Object da tela de login: os testes falam "o que", a página sabe "como". */
export class LoginPage {
  private readonly campos = {
    email: '[data-testid="email"]',
    senha: '[data-testid="senha"]',
    entrar: '[data-testid="entrar"]',
    cadastrar: '[data-testid="cadastrar"]',
    alerta: '.alert',
  }

  visitar(): this {
    cy.visit('/login')
    return this
  }

  entrar(email: string, senha: string): this {
    cy.get(this.campos.email).clear().type(email)
    cy.get(this.campos.senha).clear().type(senha, { log: false })
    cy.get(this.campos.entrar).click()
    return this
  }

  irParaCadastro(): this {
    cy.get(this.campos.cadastrar).click()
    return this
  }

  deveExibirAlerta(mensagem: string): this {
    cy.get(this.campos.alerta).should('be.visible').and('contain.text', mensagem)
    return this
  }
}
