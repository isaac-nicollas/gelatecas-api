import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as usuarioModel from '../models/usuario.model.js';
import { AppError } from '../utils/AppError.js';

export async function cadastrar({ nome, email, senha, tipo_vinculo, telefone }) {
  const existente = await usuarioModel.buscarPorEmail(email);
  if (existente) throw new AppError(409, 'E-mail já cadastrado.');

  const senhaHash = await bcrypt.hash(senha, 10);

  return usuarioModel.criar({ nome, email, senhaHash, tipoVinculo: tipo_vinculo, telefone });
}

export async function entrar({ email, senha }) {
  const usuario = await usuarioModel.buscarPorEmail(email);

  const senhaConfere = usuario && (await bcrypt.compare(senha, usuario.senha_hash));
  if (!senhaConfere) throw new AppError(401, 'E-mail ou senha incorretos.');

  const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

  const { senha_hash: _descartado, ...usuarioPublico } = usuario;
  return { token, usuario: usuarioPublico };
}
