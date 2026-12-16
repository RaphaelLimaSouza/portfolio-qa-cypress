import { ServeRest } from './api/serverest.api'
import { novoUsuario, type Usuario } from './factories/usuario.factory'

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Cria um usuário pela API e devolve os dados com o _id. */
      criarUsuarioViaApi(admin?: boolean): Chainable<Usuario & { _id: string }>
      /** Cria um usuário admin, faz login pela API e devolve o token Bearer. */
      tokenAdmin(): Chainable<string>
      /** Faz login pela API e abre a página já autenticado (pula a tela de login). */
      visitarLogado(usuario: Usuario, caminho?: string): Chainable<void>
    }
  }
}

Cypress.Commands.add('criarUsuarioViaApi', (admin = true) => {
  const usuario = novoUsuario(admin)
  return ServeRest.criarUsuario(usuario).then((res) => {
    expect(res.status).to.eq(201)
    return { ...usuario, _id: res.body._id as string }
  })
})

Cypress.Commands.add('tokenAdmin', () => {
  return cy.criarUsuarioViaApi(true).then((u) =>
    ServeRest.login(u.email, u.password).then((res) => {
      expect(res.status).to.eq(200)
      return res.body.authorization as string
    }),
  )
})

Cypress.Commands.add('visitarLogado', (usuario: Usuario, caminho = '/home') => {
  ServeRest.login(usuario.email, usuario.password).then((res) => {
    expect(res.status).to.eq(200)
    cy.visit(caminho, {
      onBeforeLoad(win) {
        win.localStorage.setItem('serverest/userEmail', usuario.email)
        win.localStorage.setItem('serverest/userNome', usuario.nome)
        win.localStorage.setItem('serverest/userToken', res.body.authorization)
      },
    })
  })
})

export {}
