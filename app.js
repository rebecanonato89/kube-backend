const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 8080;

const dbConfig = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 5432,
};

const pool = new Pool(dbConfig);

// === Rotas da API ===

// Rota Raiz (/)
app.get('/', (req, res) => {
  res.send('Olá! O meu backend está a funcionar no Kubernetes!');
});

// Rota de Teste do Banco de Dados (/db-test)
app.get('/db-test', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();

    res.json({
      message: 'Conexão com o PostgreSQL bem-sucedida!',
      data: result.rows[0],
    });
  } catch (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
    res.status(500).json({
      error: 'Falha ao conectar ao banco de dados.',
      details: err.message,
      config_used: { ...dbConfig, password: '[SECURE]' },
    });
  }
});

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`Servidor a correr na porta ${PORT}`);
});
