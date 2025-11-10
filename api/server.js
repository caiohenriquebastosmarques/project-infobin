// server.js
const express = require('express');
const db = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Importar e usar as rotas de usuário
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes'); // Novo import
app.use('/api/admin', adminRoutes);
app.use('/api/usuarios', userRoutes); // Nova rota base

// Testar a conexão
db.getConnection()
  .then(connection => {
    console.log('Conectado ao banco de dados MySQL!');
    connection.release();
  })
  .catch(err => {
    console.error('Erro ao conectar ao banco de dados:', err.stack);
  });

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});