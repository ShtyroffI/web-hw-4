import { z } from 'zod';

z.config(z.locales.ru());

// coerce: формы бэкофиса присылают строки, zod сам превращает их в числа и даты
export const idSchema = z.coerce.number({ error: 'Неверный id' }).int().positive();

export const concertSchema = z.object({
  title: z.string().trim().min(1, 'Укажите название'),
  description: z.string().trim().min(1, 'Укажите описание'),
  date: z.coerce.date({ error: 'Неверная дата' }),
  price: z.coerce.number().int().min(0, 'Цена не может быть отрицательной'),
  venueId: idSchema,
  artistId: idSchema,
});

export const venueSchema = z.object({
  name: z.string().trim().min(1, 'Укажите название'),
  city: z.string().trim().min(1, 'Укажите город'),
  address: z.string().trim().min(1, 'Укажите адрес'),
  capacity: z.coerce.number().int().positive('Вместимость должна быть больше 0'),
});

export const artistSchema = z.object({
  name: z.string().trim().min(1, 'Укажите имя'),
  genre: z.string().trim().min(1, 'Укажите жанр'),
  bio: z.string().trim().min(1, 'Укажите описание'),
});
