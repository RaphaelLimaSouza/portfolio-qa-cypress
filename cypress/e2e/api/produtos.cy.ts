import { ServeRest } from '../../support/api/serverest.api'
import { novoProduto } from '../../support/factories/usuario.factory'

describe('API · /produtos (autorização)', () => {
  it('admin cadastra e exclui produto', () => {
    cy.tokenAdmin().then((token) => {
      ServeRest.criarProduto(novoProduto(), token).then((res) => {
        expect(res.status).to.eq(201)
        expect(res.body.message).to.eq('Cadastro realizado com sucesso')
        ServeRest.excluirProduto(res.body._id, token).its('body.message').should('eq', 'Registro excluído com sucesso')
      })
    })
  })

  it('bloqueia cadastro sem token (401)', () => {
    ServeRest.criarProduto(novoProduto()).then((res) => {
      expect(res.status).to.eq(401)
      expect(res.body.message).to.eq(
        'Token de acesso ausente, inválido, expirado ou usuário do token não existe mais',
      )
    })
  })

  it('bloqueia cadastro por usuário não administrador (403)', () => {
    cy.criarUsuarioViaApi(false).then((cliente) => {
      ServeRest.login(cliente.email, cliente.password).then((login) => {
        ServeRest.criarProduto(novoProduto(), login.body.authorization).then((res) => {
          expect(res.status).to.eq(403)
          expect(res.body.message).to.eq('Rota exclusiva para administradores')
        })
      })
    })
  })

  it('rejeita produto com nome duplicado (400)', () => {
    const produto = novoProduto()
    cy.tokenAdmin().then((token) => {
      ServeRest.criarProduto(produto, token).its('status').should('eq', 201)
      ServeRest.criarProduto(produto, token).then((res) => {
        expect(res.status).to.eq(400)
        expect(res.body.message).to.eq('Já existe produto com esse nome')
      })
    })
  })
})
