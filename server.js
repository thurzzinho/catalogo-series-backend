// Carrega as senhas e configurações secretas que estão no arquivo .env
require('dotenv').config();

// Traz o Express (que cria o servidor) e o Mongoose (que fala com o MongoDB)
const express = require('express');
const mongoose = require('mongoose');
// Traz o CORS (que libera o celular para conversar com esse servidor)
const cors = require('cors');

// Cria o aplicativo do servidor
const app = express();

// Libera o acesso externo (CORS)
app.use(cors());

// servidor, ler dados no formato JSON que o app vai enviar
app.use(express.json());

// Pega o link secreto do banco de dados lá do arquivo .env e tenta conectar
mongoose
  .connect(process.env.MONGO_URI)
  //se der certo fale que conectou
  .then(() => {
    console.log('Conectado ao MongoDB Atlas com sucesso!');
  })
  // se der erro, pegue o erro e diga que não foi possível conectar
  .catch((erro) => {
    console.log('Erro ao conectar no MongoDB:', erro);
  });

// Rota de teste: quando alguém abrir http://localhost:3000 no navegador, responde isso
app.get('/', (req, res) => {
  res.json({ mensagem: 'API do Diário de Séries funcionando!' });
});

// Define a porta (pega do .env ou usa a 3000 como padrão)
const PORT = process.env.PORT || 3000;

// Liga o servidor e fica esperando pedidos
app.listen(PORT, () => {
  console.log('Servidor rodando na porta ' + PORT);
});

// traz o as rotas de séries
const seriesRoutes = require('./src/routes/seriesRoutes');
app.use('/series', seriesRoutes);