import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3010;

// Servir arquivos estáticos da pasta dist (após build)
app.use(express.static(join(__dirname, 'dist')));

// Fallback para SPA - todas as rotas servem index.html
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📦 Servindo arquivos estáticos da pasta 'dist'`);
  console.log(`💡 Execute 'npm run build' antes de rodar o servidor em produção`);
});
