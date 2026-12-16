import { faker } from '@faker-js/faker'

export interface Usuario {
  nome: string
  email: string
  password: string
  administrador: 'true' | 'false'
}

export interface Produto {
  nome: string
  preco: number
  descricao: string
  quantidade: number
}

/** Gera um usuário único a cada chamada, evitando conflito entre execuções paralelas. */
export const novoUsuario = (admin = true): Usuario => ({
  nome: faker.person.fullName(),
  email: `qa.${Date.now()}.${faker.string.alphanumeric(6)}@portfolio.dev`.toLowerCase(),
  password: faker.internet.password({ length: 10 }),
  administrador: admin ? 'true' : 'false',
})

export const novoProduto = (): Produto => ({
  nome: `${faker.commerce.productName()} ${faker.string.alphanumeric(8)}`,
  preco: faker.number.int({ min: 10, max: 5000 }),
  descricao: faker.commerce.productDescription().slice(0, 80),
  quantidade: faker.number.int({ min: 1, max: 100 }),
})
