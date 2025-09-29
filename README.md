# 🛒 API de Produtos (CRUD em memória)

## 📌 Descrição
API REST simples para gerenciar uma lista de produtos com operações CRUD. Os dados são armazenados em memória usando um array.

## 📋 Schema do Produto
```json
{
  "id": number,
  "nome": string,
  "preco": number
}
```

## 🚀 Como rodar o projeto

### Pré-requisitos
- Node.js instalado
- npm instalado

### Instalação
```bash
npm install
```

### Executar
```bash
npm start
```

O servidor estará rodando em: `http://localhost:3000`

## 📚 Rotas Implementadas

### 1. **POST /produtos**
- **Descrição**: Adiciona um novo produto
- **Body**: 
```json
{
  "nome": "string",
  "preco": number
}
```
- **Status Codes**:
  - `201 Created`: Produto criado com sucesso
  - `400 Bad Request`: Dados inválidos

### 2. **GET /produtos**
- **Descrição**: Retorna todos os produtos cadastrados
- **Status Codes**:
  - `200 OK`: Lista de produtos retornada

### 3. **GET /produtos/:id**
- **Descrição**: Retorna um único produto pelo ID
- **Status Codes**:
  - `200 OK`: Produto encontrado
  - `404 Not Found`: Produto não encontrado
  - `400 Bad Request`: ID inválido

### 4. **PUT /produtos/:id**
- **Descrição**: Atualiza todos os campos de um produto existente
- **Body**: 
```json
{
  "nome": "string",
  "preco": number
}
```
- **Status Codes**:
  - `200 OK`: Produto atualizado
  - `404 Not Found`: Produto não encontrado
  - `400 Bad Request`: Dados inválidos

### 5. **PATCH /produtos/:id**
- **Descrição**: Atualiza parcialmente um produto (nome ou preço)
- **Body**: 
```json
{
  "nome": "string (opcional)",
  "preco": number (opcional)
}
```
- **Status Codes**:
  - `200 OK`: Produto atualizado
  - `404 Not Found`: Produto não encontrado
  - `400 Bad Request`: Dados inválidos

### 6. **DELETE /produtos/:id**
- **Descrição**: Remove um produto da lista
- **Status Codes**:
  - `204 No Content`: Produto removido com sucesso
  - `404 Not Found`: Produto não encontrado
  - `400 Bad Request`: ID inválido

## 🔧 Validações Implementadas

- **IDs**: Devem ser sempre numéricos
- **Nome**: Campo obrigatório (string)
- **Preço**: Campo obrigatório, deve ser um número positivo
- **Unicidade**: IDs são únicos e incrementais

## 📁 Estrutura do Projeto

```
├── main.js                 # Servidor principal
├── routes/
│   └── products.routes.js   # Rotas dos produtos
├── package.json            # Dependências
└── README.md               # Documentação
```

## 🛠️ Melhorias Implementadas

✅ **Correções realizadas**:
- Bug na rota PUT corrigido (agora retorna o produto completo)
- Validação na rota DELETE (verifica se produto existe)
- Separação de responsabilidades (rotas em arquivo separado)
- Validações aprimoradas para todos os endpoints
- Validação de ID numérico em todas as rotas

✅ **Organização**:
- Código limpo e bem documentado
- Separação entre servidor principal e rotas
- Comentários explicativos nas funções principais

## 🧪 Exemplo de Uso

### Criar um produto:
```bash
POST http://localhost:3000/produtos
Content-Type: application/json

{
  "nome": "Notebook",
  "preco": 2500.99
}
```

### Listar todos os produtos:
```bash
GET http://localhost:3000/produtos
```

### Buscar produto por ID:
```bash
GET http://localhost:3000/produtos/1
```

### Atualizar produto completo:
```bash
PUT http://localhost:3000/produtos/1
Content-Type: application/json

{
  "nome": "Notebook Gamer",
  "preco": 3500.99
}
```

### Atualizar parcialmente:
```bash
PATCH http://localhost:3000/produtos/1
Content-Type: application/json

{
  "preco": 3000.00
}
```

### Deletar produto:
```bash
DELETE http://localhost:3000/produtos/1
```

## � Testes no Postman

### 🔹 POST /produtos - Criar produto
![POST /produtos](./img/atv1_post.png)

### 🔹 GET /produtos - Listar todos os produtos
![GET /produtos](./img/atv1_get_all.png)

### 🔹 GET /produtos/:id - Buscar produto (Sucesso)
![GET /produtos/:id - OK](./img/atv1_get_id_ok.png)

### 🔹 GET /produtos/:id - Produto não encontrado (404)
![GET /produtos/:id - 404](./img/atv1_get_id_404.png)

### 🔹 PUT /produtos/:id - Atualizar produto (Sucesso)
![PUT /produtos/:id - OK](./img/atv1_put_ok.png)

### 🔹 PUT /produtos/:id - Produto não encontrado (404)
![PUT /produtos/:id - 404](./img/atv1_put_404.png)

### 🔹 PATCH /produtos/:id - Atualizar parcialmente (Sucesso)
![PATCH /produtos/:id - OK](./img/atv1_patch_ok.png)

### 🔹 PATCH /produtos/:id - Produto não encontrado (404)
![PATCH /produtos/:id - 404](./img/atv1_patch_404.png)

### 🔹 DELETE /produtos/:id - Deletar produto (Sucesso)
![DELETE /produtos/:id - OK](./img/atv1_delete_ok.png)

### 🔹 DELETE /produtos/:id - Produto não encontrado (404)
![DELETE /produtos/:id - 404](./img/atv1_delete_404.png)

## ���📊 Status Codes Utilizados

| Código | Descrição | Quando é usado |
|--------|-----------|----------------|
| 200 | OK | Operações GET, PUT, PATCH bem-sucedidas |
| 201 | Created | POST bem-sucedido |
| 204 | No Content | DELETE bem-sucedido |
| 400 | Bad Request | Dados inválidos ou ID inválido |
| 404 | Not Found | Recurso não encontrado |

## 🚧 Dificuldades Encontradas e Soluções

1. **Bug na rota PUT**: Estava retornando apenas o preço em vez do produto completo
   - **Solução**: Corrigido para retornar `res.json(produto)`

2. **Validação na rota DELETE**: Não verificava se o produto existia
   - **Solução**: Adicionada verificação antes de filtrar o array

3. **Organização do código**: Tudo estava no main.js
   - **Solução**: Criado arquivo separado de rotas usando Express Router

4. **Validações**: Faltavam validações básicas
   - **Solução**: Implementadas validações para ID numérico, campos obrigatórios e tipos de dados