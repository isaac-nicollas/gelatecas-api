// Arquivo: src/schemas/auth.schema.js
// Regras de validação (zod) dos dados de cadastro e login.
import { z } from 'zod';

export const cadastroSchema = z.object({
  nome: z.string().trim().min(2, 'O nome deve ter ao menos 2 caracteres.').max(100, 'Nome muito longo.'),
  email: z.string().trim().toLowerCase().email('E-mail inválido.').max(150, 'E-mail muito longo.'),
  // bcrypt só considera os primeiros 72 caracteres, por isso o limite máximo
  senha: z.string().min(6, 'A senha deve ter ao menos 6 caracteres.').max(72, 'A senha deve ter no máximo 72 caracteres.'),
  tipo_vinculo: z.enum(['aluno', 'servidor'], { message: 'O vínculo deve ser "aluno" ou "servidor".' }),
  // telefone é opcional; se vier, aceita dígitos, espaços, parênteses, + e -
  telefone: z
    .string()
    .trim()
    .regex(/^[\d\s()+-]{10,20}$/, 'Telefone inválido.')
    .optional()
    .or(z.literal('')),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('E-mail inválido.'),
  senha: z.string().min(1, 'Informe a senha.'),
});
