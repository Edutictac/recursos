import { flashFileUrl } from './web-url.js';

const params = new URLSearchParams(location.search);
const container = document.querySelector('#player');
const title = params.get('title') || 'Flash';
document.querySelector('#title').textContent = title;
document.title = `${title} · Banc de recursos`;

try {
  const url = flashFileUrl(params.get('url'));
  if (!url) throw new Error('Invalid URL');
  const player = window.RufflePlayer.newest().createPlayer();
  container.appendChild(player);
  await player.load({url});
} catch (error) {
  console.error('No se pudo cargar la actividad Flash', error);
  container.textContent = 'No se ha podido cargar la actividad Flash.';
}
