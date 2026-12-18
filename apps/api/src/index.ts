import express, { type ErrorRequestHandler } from 'express';
import cors from 'cors';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import { concertsRouter } from './routes/concerts.js';
import { venuesRouter } from './routes/venues.js';
import { artistsRouter } from './routes/artists.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/concerts', concertsRouter);
app.use('/api/venues', venuesRouter);
app.use('/api/artists', artistsRouter);

// Express 5 сам ловит ошибки из async-обработчиков и передаёт их сюда
const handleErrors: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof z.ZodError) {
    const { formErrors, fieldErrors } = z.flattenError(err);
    res.status(400).json({ error: formErrors[0] ?? 'Ошибка валидации', fields: fieldErrors });
    return;
  }
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
    res.status(404).json({ error: 'Запись не найдена' });
    return;
  }
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2003') {
    res.status(400).json({ error: 'Связанная запись (площадка или артист) не найдена' });
    return;
  }
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
};
app.use(handleErrors);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`API: http://localhost:${port}/api`));
