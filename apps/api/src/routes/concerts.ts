import { Router } from 'express';
import { prisma } from '../db.js';
import { concertSchema, idSchema } from '../schemas.js';
import { revalidateSite } from '../revalidate.js';

export const concertsRouter = Router();

const withVenueAndArtist = { venue: true, artist: true };

concertsRouter.get('/', async (req, res) => {
  const concerts = await prisma.concert.findMany({
    include: withVenueAndArtist,
    orderBy: { date: 'asc' },
  });
  res.json(concerts);
});

concertsRouter.get('/:id', async (req, res) => {
  const concert = await prisma.concert.findUniqueOrThrow({
    where: { id: idSchema.parse(req.params.id) },
    include: withVenueAndArtist,
  });
  res.json(concert);
});

concertsRouter.post('/', async (req, res) => {
  const concert = await prisma.concert.create({
    data: concertSchema.parse(req.body),
    include: withVenueAndArtist,
  });
  await revalidateSite();
  res.status(201).json(concert);
});

concertsRouter.patch('/:id', async (req, res) => {
  const concert = await prisma.concert.update({
    where: { id: idSchema.parse(req.params.id) },
    data: concertSchema.partial().parse(req.body),
    include: withVenueAndArtist,
  });
  await revalidateSite();
  res.json(concert);
});

concertsRouter.delete('/:id', async (req, res) => {
  await prisma.concert.delete({ where: { id: idSchema.parse(req.params.id) } });
  await revalidateSite();
  res.status(204).send();
});
