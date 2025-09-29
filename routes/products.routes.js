const express = require('express');
const router = express.Router();

// Simular a persistência na memória do servidor usando um array
let produtos = [];
let idCounter = 1;

// POST /produtos - Adiciona um novo produto
router.post('/', (req, res) => {
  const { nome, preco } = req.body;
  
  // Validações básicas
  if (!nome || !preco) {
    return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
  }
  
  if (typeof preco !== 'number' || preco <= 0) {
    return res.status(400).json({ erro: 'Preço deve ser um número positivo' });
  }
  
  const novoProduto = { id: idCounter++, nome, preco };
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

// GET /produtos - Retorna todos os produtos
router.get('/', (req, res) => {
  res.json(produtos);
});

// GET /produtos/:id - Retorna um produto específico
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  // Validar se o ID é um número válido
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID deve ser um número válido' });
  }
  
  const produto = produtos.find(p => p.id === id);
  if (!produto) {
    return res.status(404).json({ erro: `Produto com ID ${id} não encontrado` });
  }
  
  res.json(produto);
});

// PUT /produtos/:id - Atualiza todos os campos de um produto
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, preco } = req.body;
  
  // Validar se o ID é um número válido
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID deve ser um número válido' });
  }
  
  // Validações básicas
  if (!nome || !preco) {
    return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
  }
  
  if (typeof preco !== 'number' || preco <= 0) {
    return res.status(400).json({ erro: 'Preço deve ser um número positivo' });
  }
  
  const produto = produtos.find(u => u.id === id);
  if (!produto) {
    return res.status(404).json({ erro: `Produto com ID ${id} não encontrado` });
  }
  
  produto.nome = nome;
  produto.preco = preco;
  res.json(produto); // Corrigido: retorna o produto completo, não apenas o preço
});

// PATCH /produtos/:id - Atualiza parcialmente um produto
router.patch('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  // Validar se o ID é um número válido
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID deve ser um número válido' });
  }
  
  const produto = produtos.find(u => u.id === id);
  if (!produto) {
    return res.status(404).json({ erro: `Produto com ID ${id} não encontrado` });
  }
  
  // Validar preço se fornecido
  if (req.body.preco !== undefined) {
    if (typeof req.body.preco !== 'number' || req.body.preco <= 0) {
      return res.status(400).json({ erro: 'Preço deve ser um número positivo' });
    }
  }
  
  // Atualiza apenas os campos enviados no JSON
  Object.assign(produto, req.body);
  res.json(produto);
});

// DELETE /produtos/:id - Remove um produto
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  // Validar se o ID é um número válido
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID deve ser um número válido' });
  }
  
  // Verificar se o produto existe antes de tentar deletar
  const produto = produtos.find(p => p.id === id);
  if (!produto) {
    return res.status(404).json({ erro: `Produto com ID ${id} não encontrado` });
  }
  
  produtos = produtos.filter(u => u.id !== id);
  res.status(204).send(); // No Content
});

module.exports = router;