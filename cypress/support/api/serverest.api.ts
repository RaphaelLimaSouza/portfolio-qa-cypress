import type { Produto, Usuario } from '../factories/usuario.factory'

const api = (): string => Cypress.env('apiUrl')

/** Camada de serviço: concentra as chamadas HTTP para os testes lerem como regras de negócio. */
export const ServeRest = {
  criarUsuario: (usuario: Partial<Usuario>) =>
    cy.request({ method: 'POST', url: `${api()}/usuarios`, body: usuario, failOnStatusCode: false }),

  buscarUsuario: (id: string) =>
    cy.request({ method: 'GET', url: `${api()}/usuarios/${id}`, failOnStatusCode: false }),

  listarUsuarios: (filtros: Record<string, string> = {}) =>
    cy.request({ method: 'GET', url: `${api()}/usuarios`, qs: filtros, failOnStatusCode: false }),

  editarUsuario: (id: string, usuario: Usuario) =>
    cy.request({ method: 'PUT', url: `${api()}/usuarios/${id}`, body: usuario, failOnStatusCode: false }),

  excluirUsuario: (id: string) =>
    cy.request({ method: 'DELETE', url: `${api()}/usuarios/${id}`, failOnStatusCode: false }),

  login: (email: string, password: string) =>
    cy.request({ method: 'POST', url: `${api()}/login`, body: { email, password }, failOnStatusCode: false }),

  criarProduto: (produto: Partial<Produto>, token?: string) =>
    cy.request({
      method: 'POST',
      url: `${api()}/produtos`,
      body: produto,
      headers: token ? { Authorization: token } : {},
      failOnStatusCode: false,
    }),

  excluirProduto: (id: string, token: string) =>
    cy.request({
      method: 'DELETE',
      url: `${api()}/produtos/${id}`,
      headers: { Authorization: token },
      failOnStatusCode: false,
    }),
}
