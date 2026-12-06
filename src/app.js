// Arquivo: src/app.js
// Configura o Express: middlewares globais, rotas e tratamento de erros.
import cors from 'cors';
import express from 'express';
import routes from './routes/index.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/erros.js';

const app = express();

app.use(cors());          // permite que o app mobile acesse a API
app.use(express.json());  // lê o corpo das requisições em JSON

app.use('/api', routes);

// Sempre por último: rota inexistente e tratamento de erros
app.use(rotaNaoEncontrada);
app.use(tratarErros);

export default app;
