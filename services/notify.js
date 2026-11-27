async function sendNotification(text) {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) {
    console.log('[Notify] DISCORD_WEBHOOK_URL не задан, пропускаем');
    return;
  }
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: text })
    });
    if (!resp.ok) {
      console.log('[Notify] ошибка:', resp.status, await resp.text());
    } else {
      console.log('[Notify] отправлено');
    }
  } catch (e) {
    console.log('[Notify] network error:', e.message);
  }
}

module.exports = { sendNotification };