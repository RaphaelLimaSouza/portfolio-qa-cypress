import { CadastroPage } from '../../support/pages/cadastro.page'
import { HomePage } from '../../support/pages/home.page'
import { LoginPage } from '../../support/pages/login.page'
import { novoUsuario } from '../../support/factories/usuario.factory'

describe('Front · Cadastro de usuário', () => {
  const cadastro = new CadastroPage()
  const home = new HomePage()

  it('cadastra um administrador e entra direto na área admin', () => {
    const admin = novoUsuario(true)
    cadastro.visitar().preencher(admin).enviar()
    cy.contains('Cadastro realizado com sucesso').should('be.visible')
    home.deveEstarNaAreaAdmin(admin.nome)
  })

  it('cadastra um cliente e entra direto na loja', () => {
    const cliente = novoUsuario(false)
    cadastro.visitar().preencher(cliente).enviar()
    home.deveEstarNaLoja()
  })

  it('bloqueia cadastro com e-mail já utilizado', () => {
    cy.criarUsuarioViaApi(false).then((existente) => {
      cadastro.visitar().preencher({ ...novoUsuario(false), email: existente.email }).enviar()
      new LoginPage().deveExibirAlerta('Este email já está sendo usado')
    })
  })
})
