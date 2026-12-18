// Просим Next.js пересобрать страницы сайта после изменения данных (on-demand ISR).
// Если сайт не запущен, не роняем запрос: страницы всё равно обновятся по таймеру revalidate.
export async function revalidateSite() {
  try {
    await fetch(`${process.env.WEB_URL}/api/revalidate`, {
      method: 'POST',
      headers: { 'x-revalidate-secret': process.env.REVALIDATE_SECRET ?? '' },
    });
  } catch {
    console.warn('Не удалось вызвать ревалидацию сайта');
  }
}
