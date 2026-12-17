# Atividade de coding Mobile: Diário de Séries — Backend (API REST)

API REST desenvolvida em **Node.js, Express e Mongoose (MongoDB)** para gerenciar um diário pessoal de séries com operações completas de CRUD (Cadastrar, Listar, Editar e Excluir).

## Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Mongoose](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [CORS](https://www.npmjs.com/package/cors)
- [dotenv](https://www.npmjs.com/package/dotenv)

## Rotas da API

- `GET /series` — Lista todas as séries cadastradas
- `POST /series` — Cadastra uma nova série (`titulo`, `episodioAtual`, `nota`, `status`)
- `PUT /series/:id` — Atualiza os dados de uma série pelo ID
- `DELETE /series/:id` — Exclui uma série pelo ID

## Como rodar o projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/thurzzinho/catalogo-series-backend.git
   ```

2. Entre na pasta do projeto:
   ```bash
   cd catalogo-series-backend
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Crie um arquivo `.env` na raiz do projeto com a sua string de conexão do MongoDB:
   ```env
   MONGO_URI=sua_string_de_conexao_do_mongodb_atlas
   PORT=3000
   ```

5. Inicie o servidor:
   ```bash
   node server.js
   ```

O servidor estará rodando em `http://localhost:3000`.
