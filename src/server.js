// Arquivo: src/server.js
// Ponto de entrada: confere o banco e sobe o servidor HTTP.
import 'dotenv/config';
import app from './app.js';
import { testarConexao } from './config/db.js';

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET não definida. Confira o arquivo .env.');
  process.exit(1);
}

try {
  await testarConexao();
  console.log('Conectado ao PostgreSQL.');
} catch (erro) {
  console.error('Não foi possível conectar ao PostgreSQL:', erro.message);
  console.error('Confira se o banco está rodando e se o DATABASE_URL do .env está correto.');
  process.exit(1);
}

// 0.0.0.0 permite que o celular (na mesma rede Wi-Fi) acesse a API pelo IP do computador
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API do Gelatecas rodando em http://localhost:${PORT}/api`);
});
