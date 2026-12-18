import { Router } from 'express';
import { prisma } from '../db.js';
import { artistSchema, idSchema } from '../schemas.js';
import { revalidateSite } from '../revalidate.js';

export const artistsRouter = Router();

artistsRouter.get('/', async (req, res) => {
  const artists = await prisma.artist.findMany({ orderBy: { name: 'asc' } });
  res.json(artists);
});

artistsRouter.get('/:id', async (req, res) => {
  const artist = await prisma.artist.findUniqueOrThrow({
    where: { id: idSchema.parse(req.params.id) },
    include: { concerts: { include: { venue: true, artist: true }, orderBy: { date: 'asc' } } },
  });
  res.json(artist);
});

artistsRouter.post('/', async (req, res) => {
  const artist = await prisma.artist.create({ data: artistSchema.parse(req.body) });
  await revalidateSite();
  res.status(201).json(artist);
});

artistsRouter.patch('/:id', async (req, res) => {
  const artist = await prisma.artist.update({
    where: { id: idSchema.parse(req.params.id) },
    data: artistSchema.partial().parse(req.body),
  });
  await revalidateSite();
  res.json(artist);
});

artistsRouter.delete('/:id', async (req, res) => {
  await prisma.artist.delete({ where: { id: idSchema.parse(req.params.id) } });
  await revalidateSite();
  res.status(204).send();
});
