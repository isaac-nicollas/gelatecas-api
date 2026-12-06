// Arquivo: src/services/auth.service.js
// Camada "service": regras de negócio. Usa os models e lança AppError quando algo viola uma regra.
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as usuarioModel from '../models/usuario.model.js';
import { AppError } from '../utils/AppError.js';

// Cadastra um novo usuário (RN01: e-mail único; RN02: senha guardada como hash).
export async function cadastrar({ nome, email, senha, tipo_vinculo, telefone }) {
  const existente = await usuarioModel.buscarPorEmail(email);
  if (existente) throw new AppError(409, 'E-mail já cadastrado.');

  // O "10" é o custo do hash: quanto maior, mais difícil de quebrar (e mais lento).
  const senhaHash = await bcrypt.hash(senha, 10);

  return usuarioModel.criar({ nome, email, senhaHash, tipoVinculo: tipo_vinculo, telefone });
}

// Confere e-mail e senha; se estiverem certos, devolve um token JWT válido por 7 dias.
export async function entrar({ email, senha }) {
  const usuario = await usuarioModel.buscarPorEmail(email);

  // Mesma mensagem para e-mail inexistente e senha errada: não revela quais e-mails existem.
  const senhaConfere = usuario && (await bcrypt.compare(senha, usuario.senha_hash));
  if (!senhaConfere) throw new AppError(401, 'E-mail ou senha incorretos.');

  const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

  // Remove o hash da senha antes de devolver o usuário
  const { senha_hash: _descartado, ...usuarioPublico } = usuario;
  return { token, usuario: usuarioPublico };
}
