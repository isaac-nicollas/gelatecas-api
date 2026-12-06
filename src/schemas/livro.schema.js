// Arquivo: src/schemas/livro.schema.js
// Regras de validação (zod) para livros, status e filtros da listagem.
import { z } from 'zod';

export const livroSchema = z.object({
  titulo: z.string().trim().min(3, 'O título deve ter ao menos 3 caracteres.').max(150, 'Título muito longo.'),
  autor: z.string().trim().min(3, 'O autor deve ter ao menos 3 caracteres.').max(100, 'Autor muito longo.'),
  descricao: z.string().trim().max(500, 'A descrição deve ter no máximo 500 caracteres.').optional().or(z.literal('')),
  // coerce converte "2" em 2, caso o valor chegue como texto
  categoria_id: z.coerce.number({ message: 'Selecione uma categoria.' }).int().positive('Selecione uma categoria.'),
  condicao: z.enum(['novo', 'bom', 'regular', 'desgastado'], { message: 'Condição inválida.' }),
  tipo: z.enum(['doacao', 'troca'], { message: 'O tipo deve ser "doacao" ou "troca".' }),
  local_retirada: z.string().trim().min(2, 'Informe o local de retirada.').max(100, 'Local muito longo.'),
});

export const statusSchema = z.object({
  status: z.enum(['disponivel', 'indisponivel'], { message: 'O status deve ser "disponivel" ou "indisponivel".' }),
});

// Filtros opcionais da listagem: /api/livros?busca=...&categoria_id=...&tipo=...
export const filtrosSchema = z.object({
  busca: z.string().trim().optional(),
  categoria_id: z.coerce.number().int().positive().optional(),
  tipo: z.enum(['doacao', 'troca']).optional(),
});

// Parâmetro :id da rota
export const idSchema = z.object({
  id: z.coerce.number({ message: 'ID inválido.' }).int('ID inválido.').positive('ID inválido.'),
});
