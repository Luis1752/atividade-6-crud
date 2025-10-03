const express = require('express');
const routes = require('./userRoutes');

const app = express();
app.use(express.json());
app.use(routes);

// Rota raiz só para teste no navegador
app.get('/', (req, res) => {
    res.send('🚀 API rodando com Express + PostgreSQL');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
