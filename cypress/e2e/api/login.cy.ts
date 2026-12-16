import { ServeRest } from '../../support/api/serverest.api'

describe('API · /login', () => {
  it('autentica com credenciais válidas e devolve token Bearer', () => {
    cy.criarUsuarioViaApi().then((u) => {
      ServeRest.login(u.email, u.password).then((res) => {
        expect(res.status).to.eq(200)
        expect(res.body.message).to.eq('Login realizado com sucesso')
        expect(res.body.authorization).to.match(/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/)
      })
    })
  })

  it('recusa senha incorreta (401)', () => {
    cy.criarUsuarioViaApi().then((u) => {
      ServeRest.login(u.email, 'senha-errada').then((res) => {
        expect(res.status).to.eq(401)
        expect(res.body.message).to.eq('Email e/ou senha inválidos')
      })
    })
  })

  it('valida campos obrigatórios (400)', () => {
    ServeRest.login('', '').then((res) => {
      expect(res.status).to.eq(400)
      expect(res.body).to.deep.eq({
        email: 'email não pode ficar em branco',
        password: 'password não pode ficar em branco',
      })
    })
  })
})
