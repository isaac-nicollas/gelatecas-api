
import cors from 'cors';
import express from 'express';
import routes from './routes/index.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/erros.js';

const app = express();

app.use(cors());          
app.use(express.json());  

app.use('/api', routes);


app.use(rotaNaoEncontrada);
app.use(tratarErros);

export default app;
