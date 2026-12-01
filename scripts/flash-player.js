const params = new URLSearchParams(location.search);
const container = document.querySelector('#player');
const title = params.get('title') || 'Flash';
document.querySelector('#title').textContent = title;
document.title = `${title} · Banc de recursos`;

try {
  if (!params.get('url')) throw new Error('Missing URL');
  const url = new URL(params.get('url'), location.origin);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Invalid URL');
  const player = window.RufflePlayer.newest().createPlayer();
  container.appendChild(player);
  await player.load({url: url.href});
} catch (error) {
  console.error('No se pudo cargar la actividad Flash', error);
  container.textContent = 'No se ha podido cargar la actividad Flash.';
}
