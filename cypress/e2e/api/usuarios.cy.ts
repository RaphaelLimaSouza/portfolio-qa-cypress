import { ServeRest } from '../../support/api/serverest.api'
import { novoUsuario } from '../../support/factories/usuario.factory'

describe('API · /usuarios', () => {
  context('Cadastro', () => {
    it('POST cria usuário com sucesso (201)', () => {
      ServeRest.criarUsuario(novoUsuario()).then((res) => {
        expect(res.status).to.eq(201)
        expect(res.body.message).to.eq('Cadastro realizado com sucesso')
        expect(res.body._id).to.match(/^[A-Za-z0-9]{16}$/)
        expect(res.duration, 'tempo de resposta').to.be.lessThan(3000)
      })
    })

    it('POST rejeita e-mail duplicado (400)', () => {
      cy.criarUsuarioViaApi().then((existente) => {
        ServeRest.criarUsuario({ ...novoUsuario(), email: existente.email }).then((res) => {
          expect(res.status).to.eq(400)
          expect(res.body.message).to.eq('Este email já está sendo usado')
        })
      })
    })

    it('POST valida formato de e-mail (400)', () => {
      ServeRest.criarUsuario({ ...novoUsuario(), email: 'email-invalido' }).then((res) => {
        expect(res.status).to.eq(400)
        expect(res.body.email).to.eq('email deve ser um email válido')
      })
    })
  })

  context('Consulta', () => {
    it('GET lista usuários com contrato esperado', () => {
      ServeRest.listarUsuarios().then((res) => {
        expect(res.status).to.eq(200)
        expect(res.body).to.have.all.keys('quantidade', 'usuarios')
        expect(res.body.usuarios).to.be.an('array')
        expect(res.body.quantidade).to.eq(res.body.usuarios.length)
      })
    })

    it('GET busca por id retorna os dados cadastrados', () => {
      cy.criarUsuarioViaApi(false).then((u) => {
        ServeRest.buscarUsuario(u._id).then((res) => {
          expect(res.status).to.eq(200)
          expect(res.body).to.include({ nome: u.nome, email: u.email, administrador: 'false' })
        })
      })
    })

    it('GET com id inexistente retorna 400', () => {
      ServeRest.buscarUsuario('AAAAAAAAAAAAAAAA').then((res) => {
        expect(res.status).to.eq(400)
        expect(res.body.message).to.eq('Usuário não encontrado')
      })
    })
  })

  context('Alteração e exclusão', () => {
    it('PUT altera o nome do usuário', () => {
      cy.criarUsuarioViaApi().then((u) => {
        const { _id, ...dados } = u
        ServeRest.editarUsuario(_id, { ...dados, nome: 'Nome Editado QA' }).then((res) => {
          expect(res.status).to.eq(200)
          expect(res.body.message).to.eq('Registro alterado com sucesso')
        })
        ServeRest.buscarUsuario(_id).its('body.nome').should('eq', 'Nome Editado QA')
      })
    })

    it('DELETE exclui o usuário e ele deixa de existir', () => {
      cy.criarUsuarioViaApi().then((u) => {
        ServeRest.excluirUsuario(u._id).then((res) => {
          expect(res.status).to.eq(200)
          expect(res.body.message).to.eq('Registro excluído com sucesso')
        })
        ServeRest.buscarUsuario(u._id).its('status').should('eq', 400)
      })
    })
  })
})
