import { Router } from 'express';
import { prisma } from '../db.js';
import { venueSchema, idSchema } from '../schemas.js';
import { revalidateSite } from '../revalidate.js';

export const venuesRouter = Router();

venuesRouter.get('/', async (req, res) => {
  const venues = await prisma.venue.findMany({ orderBy: { name: 'asc' } });
  res.json(venues);
});

venuesRouter.get('/:id', async (req, res) => {
  const venue = await prisma.venue.findUniqueOrThrow({
    where: { id: idSchema.parse(req.params.id) },
    include: { concerts: { include: { venue: true, artist: true }, orderBy: { date: 'asc' } } },
  });
  res.json(venue);
});

venuesRouter.post('/', async (req, res) => {
  const venue = await prisma.venue.create({ data: venueSchema.parse(req.body) });
  await revalidateSite();
  res.status(201).json(venue);
});

venuesRouter.patch('/:id', async (req, res) => {
  const venue = await prisma.venue.update({
    where: { id: idSchema.parse(req.params.id) },
    data: venueSchema.partial().parse(req.body),
  });
  await revalidateSite();
  res.json(venue);
});

venuesRouter.delete('/:id', async (req, res) => {
  await prisma.venue.delete({ where: { id: idSchema.parse(req.params.id) } });
  await revalidateSite();
  res.status(204).send();
});
