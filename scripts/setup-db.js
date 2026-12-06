// Arquivo: scripts/setup-db.js
// Cria as tabelas executando o database/schema.sql. Uso: npm run db:setup
import { readFile } from 'node:fs/promises';
import { pool } from '../src/config/db.js';

try {
  const sql = await readFile(new URL('../database/schema.sql', import.meta.url), 'utf8');
  await pool.query(sql);
  console.log('Banco configurado: tabelas e categorias criadas.');
} catch (erro) {
  console.error('Erro ao configurar o banco:', erro.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
