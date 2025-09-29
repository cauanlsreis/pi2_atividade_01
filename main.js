const express = require('express');
const productsRoutes = require('./routes/products.routes');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Rotas
app.use('/produtos', productsRoutes);

// Subir o servidor
app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});