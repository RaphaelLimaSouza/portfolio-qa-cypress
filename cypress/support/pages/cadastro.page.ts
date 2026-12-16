import type { Usuario } from '../factories/usuario.factory'

export class CadastroPage {
  private readonly campos = {
    nome: '[data-testid="nome"]',
    email: '[data-testid="email"]',
    senha: '[data-testid="password"]',
    administrador: '[data-testid="checkbox"]',
    cadastrar: '[data-testid="cadastrar"]',
  }

  visitar(): this {
    cy.visit('/cadastrarusuarios')
    return this
  }

  preencher(usuario: Usuario): this {
    cy.get(this.campos.nome).type(usuario.nome)
    cy.get(this.campos.email).type(usuario.email)
    cy.get(this.campos.senha).type(usuario.password, { log: false })
    if (usuario.administrador === 'true') cy.get(this.campos.administrador).check()
    return this
  }

  enviar(): this {
    cy.get(this.campos.cadastrar).click()
    return this
  }
}
