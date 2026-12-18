import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

await prisma.concert.deleteMany();
await prisma.venue.deleteMany();
await prisma.artist.deleteMany();

const [vtb, adrenaline, glavclub, a2] = await prisma.venue.createManyAndReturn({
  data: [
    { name: 'ВТБ Арена', city: 'Москва', address: 'Ленинградский пр-т, 36', capacity: 12000 },
    { name: 'Adrenaline Stadium', city: 'Москва', address: 'Ленинградский пр-т, 80', capacity: 7000 },
    { name: 'Главclub', city: 'Москва', address: 'ул. Электрозаводская, 21', capacity: 2000 },
    { name: 'A2 Green Concert', city: 'Санкт-Петербург', address: 'пр-т Медиков, 3', capacity: 6000 },
  ],
});

const [cream, kino, zemfira, noize] = await prisma.artist.createManyAndReturn({
  data: [
    { name: 'Cream Soda', genre: 'Электроника', bio: 'Московская электронная группа.' },
    { name: 'Кино (трибьют)', genre: 'Рок', bio: 'Трибьют-шоу главных песен группы «Кино».' },
    { name: 'Земфира', genre: 'Рок', bio: 'Певица и автор песен.' },
    { name: 'Noize MC', genre: 'Хип-хоп', bio: 'Рэп-исполнитель и музыкант.' },
  ],
});

await prisma.concert.createMany({
  data: [
    { title: 'Cream Soda. Зимний концерт', description: 'Большое шоу с новыми треками.', date: new Date('2027-01-20T19:00:00+03:00'), price: 3500, venueId: adrenaline.id, artistId: cream.id },
    { title: 'Кино. Звезда по имени Солнце', description: 'Все хиты под живой оркестр.', date: new Date('2027-02-14T20:00:00+03:00'), price: 2500, venueId: vtb.id, artistId: kino.id },
    { title: 'Земфира. Акустика', description: 'Камерный акустический вечер.', date: new Date('2027-03-08T19:30:00+03:00'), price: 6000, venueId: glavclub.id, artistId: zemfira.id },
    { title: 'Noize MC в Петербурге', description: 'Концерт с полным составом группы.', date: new Date('2027-03-21T20:00:00+03:00'), price: 4000, venueId: a2.id, artistId: noize.id },
    { title: 'Cream Soda. Open Air', description: 'Танцевальный вечер у Невы.', date: new Date('2027-05-30T21:00:00+03:00'), price: 3000, venueId: a2.id, artistId: cream.id },
  ],
});

console.log('Seed done');
await prisma.$disconnect();
