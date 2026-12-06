// Arquivo: src/config/db.js
// Conexão com o PostgreSQL usando um "pool" (conjunto de conexões reaproveitadas).
import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL não definida. Crie o arquivo .env a partir do .env.example.');
}

// O pool abre conexões sob demanda e as reutiliza entre as requisições.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Função simples para executar uma consulta SQL com parâmetros ($1, $2, ...).
// Usar parâmetros (em vez de concatenar texto) protege contra SQL Injection.
export function consultar(sql, parametros = []) {
  return pool.query(sql, parametros);
}

// Usada na inicialização do servidor para garantir que o banco está acessível.
export async function testarConexao() {
  const resultado = await pool.query('SELECT NOW() AS agora');
  return resultado.rows[0].agora;
}
