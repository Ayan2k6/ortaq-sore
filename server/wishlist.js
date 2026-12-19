import { HttpError, positiveId, readJson, sendJson, text, parsePhoto } from './http.js';

const formats = ['loan', 'on_site'];
const statuses = ['proposed', 'planned', 'available'];

async function locationInput(db, format, value) {
  if (format === 'loan') return null;
  const id = positiveId(value);
  if (!await db.prepare('SELECT id FROM locations WHERE id = ?').get(id)) {
    throw new HttpError(400, 'invalid_fields');
  }
  return id;
}

export async function wishlistRoutes({ db, req, res, path, method, user, signedIn }) {
  if (path === '/api/wishlist' && method === 'GET') {
    const ideas = await db.prepare(`SELECT w.id, w.title, w.description, w.format, w.status,
        w.location_id, l.name_en AS location_en, l.name_ru AS location_ru, w.room,
        COUNT(v.user_id) AS votes, COALESCE(MAX(v.user_id = ?), 0) AS voted,
        CASE WHEN EXISTS (SELECT 1 FROM wishlist_photos p WHERE p.wish_id = w.id) THEN '/media/wish/' || w.id ELSE NULL END AS photo_url
      FROM wishlist w LEFT JOIN locations l ON l.id = w.location_id
      LEFT JOIN wishlist_votes v ON v.wish_id = w.id
      GROUP BY w.id ORDER BY votes DESC, w.id DESC`).all(user?.id || 0);
    sendJson(res, 200, { ideas });
    return true;
  }

  if (path === '/api/wishlist' && method === 'POST') {
    signedIn(user);
    const body = await readJson(req);
    const title = text(body.title, 3, 90);
    const titleKey = title.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
    const description = text(body.description, 10, 600);
    const { format } = body;
    if (!formats.includes(format)) throw new HttpError(400, 'invalid_fields');
    const locationId = await locationInput(db, format, body.location_id);
    const photo = parsePhoto(body.imageData);
    const id = await db.transaction(async () => {
      const result = await db.prepare(`INSERT INTO wishlist
        (author_id, title, title_key, description, format, location_id)
        VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(title_key, format) DO NOTHING`)
        .run(user.id, title, titleKey, description, format, locationId);
      if (!result.changes) throw new HttpError(409, 'wish_duplicate');
      const wishId = Number(result.lastInsertRowid);
      if (photo) await db.prepare('INSERT INTO wishlist_photos (wish_id, mime_type, bytes) VALUES (?, ?, ?)')
        .run(wishId, photo.mime, photo.bytes);
      return wishId;
    });
    sendJson(res, 201, { id });
    return true;
  }

  const photoRoute = /^\/media\/wish\/(\d+)$/.exec(path);
  if (photoRoute && ['GET', 'HEAD'].includes(method)) {
    const photo = await db.prepare('SELECT mime_type, bytes FROM wishlist_photos WHERE wish_id = ?').get(positiveId(photoRoute[1]));
    if (!photo) throw new HttpError(404, 'not_found');
    res.writeHead(200, { 'Content-Type': photo.mime_type, 'Cache-Control': 'private, no-store' });
    res.end(method === 'HEAD' ? undefined : photo.bytes);
    return true;
  }

  const voteRoute = /^\/api\/wishlist\/(\d+)\/vote$/.exec(path);
  if (voteRoute && ['PUT', 'DELETE'].includes(method)) {
    signedIn(user);
    const id = positiveId(voteRoute[1]);
    await db.transaction(async () => {
      const idea = await db.prepare('SELECT status FROM wishlist WHERE id = ?').get(id);
      if (!idea) throw new HttpError(404, 'not_found');
      if (idea.status !== 'proposed') throw new HttpError(409, 'wish_vote_closed');
      if (method === 'PUT') {
        await db.prepare('INSERT OR IGNORE INTO wishlist_votes (wish_id, user_id) VALUES (?, ?)').run(id, user.id);
      } else {
        await db.prepare('DELETE FROM wishlist_votes WHERE wish_id = ? AND user_id = ?').run(id, user.id);
      }
    });
    sendJson(res, 200, { voted: method === 'PUT' });
    return true;
  }

  const statusRoute = /^\/api\/wishlist\/(\d+)$/.exec(path);
  if (statusRoute && method === 'PATCH') {
    signedIn(user);
    if (user.role !== 'admin') throw new HttpError(403, 'admin_required');
    const id = positiveId(statusRoute[1]);
    const body = await readJson(req);
    if (!statuses.includes(body.status)) throw new HttpError(400, 'invalid_fields');
    const idea = await db.prepare('SELECT format FROM wishlist WHERE id = ?').get(id);
    if (!idea) throw new HttpError(404, 'not_found');
    const locationId = await locationInput(db, idea.format, body.location_id);
    const room = idea.format === 'on_site' ? text(body.room ?? '', body.status === 'available' ? 3 : 0, 120) : '';
    await db.prepare('UPDATE wishlist SET status = ?, location_id = ?, room = ? WHERE id = ?')
      .run(body.status, locationId, room, id);
    sendJson(res, 200, { ok: true });
    return true;
  }
  return false;
}

