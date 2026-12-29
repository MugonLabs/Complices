import casos from '../privado/casos.js';
import codigos from '../privado/codigos.js';

const validos = new Set(codigos);
const json = (datos, status = 200) => new Response(JSON.stringify(datos), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});
const limpia = c => String(c || '').toUpperCase().replace(/\s+/g, '').slice(0, 40);

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/temporada-1') {
      if (request.method !== 'POST') return json({ error: 'metodo' }, 405);
      let codigo = '';
      try { codigo = limpia((await request.json()).codigo); } catch { return json({ error: 'peticion' }, 400); }
      return validos.has(codigo) ? json({ casos }) : json({ error: 'codigo' }, 403);
    }
    if (pathname.startsWith('/api/')) return json({ error: 'no existe' }, 404);
    return env.ASSETS.fetch(request);
  },
};
