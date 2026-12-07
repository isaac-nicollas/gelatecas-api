
import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL não definida. Crie o arquivo .env a partir do .env.example.');
}


export const pool = new Pool({ connectionString: process.env.DATABASE_URL });


export function consultar(sql, parametros = []) {
  return pool.query(sql, parametros);
}


export async function testarConexao() {
  const resultado = await pool.query('SELECT NOW() AS agora');
  return resultado.rows[0].agora;
}
