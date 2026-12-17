// Traz o Express para podermos criar as rotas (Router)
const express = require('express');
const router = express.Router();

// Traz o nosso "molde" de Série que criamos no passo anterior
const Serie = require('../models/Serie');

// 1. LISTAR todas as séries (GET /series)
router.get('/', async (req, res) => {
  try {
    // Vai no MongoDB e busca todas as séries salvas
    const series = await Serie.find();
    // Devolve a lista em formato JSON para quem pediu
    res.json(series);
  } catch (erro) {
    // Se der algum problema no banco, avisa com erro 500 em formato json
    // (erro interno do servidor)
    res.status(500).json({ mensagem: 'Erro ao buscar séries.' });
  }
});

// 2. CADASTRAR uma série nova (POST /series)
router.post('/', async (req, res) => {
  try {
    // Cria e salva no MongoDB usando os dados que vieram no corpo do pedido (req.body)
    const novaSerie = await Serie.create(req.body);
    // Código 201 significa "Criado com sucesso!"
    res.status(201).json(novaSerie);
  } catch (erro) {
    // Código 400 significa "O pedido veio errado" (ex: faltou o título obrigatório)
    res.status(400).json({ mensagem: 'Erro ao cadastrar série. Verifique os dados.' });
  }
});

// 3. EDITAR uma série existente pelo ID (PUT /series/:id)
router.put('/:id', async (req, res) => {
  try {
    // Procura a série pelo ID da URL e atualiza com os novos dados de req.body.
    // O "{ new: true }" manda o banco devolver a série já atualizada (e não a versão antiga)
    const serieAtualizada = await Serie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(serieAtualizada);
  } catch (erro) {
    res.status(400).json({ mensagem: 'Erro ao atualizar série.' });
  }
});

// 4. EXCLUIR uma série pelo ID (DELETE /series/:id)
router.delete('/:id', async (req, res) => {
  try {
    // Procura a série pelo ID da URL e apaga do banco
    await Serie.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Série excluída com sucesso!' });
  } catch (erro) {
    res.status(400).json({ mensagem: 'Erro ao excluir série.' });
  }
});

// Exporta todas essas rotas para o server.js conseguir ligá-las
module.exports = router;