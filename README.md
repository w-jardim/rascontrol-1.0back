# Rascontrol Backend

Backend do projeto Rascontrol, desenvolvido com NestJS, TypeScript e MySQL.

## Descrição

Este é o backend da aplicação Rascontrol, utilizando NestJS para uma arquitetura modular e escalável, TypeORM para interação com o banco de dados MySQL, e TypeScript para tipagem forte.

## Pré-requisitos

- Node.js (versão 18 ou superior)
- MySQL (versão 8 ou superior)
- npm ou yarn

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/w-jardim/rascontrol-1.0back.git
   cd rascontrol-1.0back
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o banco de dados:
   - Crie um banco de dados MySQL chamado `rascontrol_db`
   - Atualize as variáveis de ambiente no arquivo `.env` com suas credenciais do MySQL

4. Execute as migrações (se houver):
   ```bash
   npm run migration:run
   ```

## Executando a aplicação

```bash
# desenvolvimento
npm run start:dev

# produção
npm run start:prod
```

A aplicação estará disponível em `http://localhost:3000`.

## Testes

```bash
# testes unitários
npm run test

# testes e2e
npm run test:e2e

# cobertura de testes
npm run test:cov
```

## Estrutura do projeto

- `src/`: Código fonte da aplicação
  - `app.module.ts`: Módulo principal
  - `main.ts`: Ponto de entrada da aplicação
- `test/`: Testes
- `.env`: Variáveis de ambiente

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença ISC.
