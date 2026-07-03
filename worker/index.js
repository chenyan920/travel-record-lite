function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...(init.headers || {}),
    },
  });
}

function withCors(response) {
  const headers = new Headers(response.headers);
  headers.set("access-control-allow-origin", "*");
  headers.set("access-control-allow-methods", "GET,POST,PUT,DELETE,OPTIONS");
  headers.set("access-control-allow-headers", "content-type");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function normalizeLevel(value) {
  return ["must", "suggest", "assigned", "optional"].includes(value) ? value : "optional";
}

function normalizeCarrier(value) {
  const text = String(value || "").trim();
  return text ? text.slice(0, 20) : "全员";
}

function badRequest(message) {
  return withCors(json({ error: message }, { status: 400 }));
}

async function listItems(env) {
  const result = await env.DB.prepare(
    `SELECT id, name, avatar, text, level, carrier, created_at, updated_at
     FROM items
     ORDER BY created_at DESC`
  ).all();

  const rows = (result.results || []).map((row) => ({
    id: row.id,
    name: row.name,
    avatar: row.avatar,
    text: row.text,
    level: row.level,
    carrier: row.carrier,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));

  return withCors(json(rows));
}

async function createItem(request, env) {
  const payload = await request.json().catch(() => null);
  if (!payload) {
    return badRequest("invalid json");
  }

  const name = String(payload.name || "").trim().slice(0, 20);
  const avatar = String(payload.avatar || "").trim();
  const text = String(payload.text || "").trim().slice(0, 80);
  const level = normalizeLevel(String(payload.level || "").trim());
  const carrier = normalizeCarrier(payload.carrier);

  if (!name || !avatar || !text) {
    return badRequest("name avatar text required");
  }

  const id = crypto.randomUUID().replaceAll("-", "");
  const now = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO items (id, name, avatar, text, level, carrier, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(id, name, avatar, text, level, carrier, now, now).run();

  return withCors(json({
    id,
    name,
    avatar,
    text,
    level,
    carrier,
    createdAt: now,
    updatedAt: now,
  }, { status: 201 }));
}

async function updateItem(request, env, id) {
  const payload = await request.json().catch(() => null);
  if (!payload) {
    return badRequest("invalid json");
  }

  const text = String(payload.text || "").trim().slice(0, 80);
  const level = normalizeLevel(String(payload.level || "").trim());
  const carrier = normalizeCarrier(payload.carrier);
  if (!text) {
    return badRequest("text required");
  }

  const now = new Date().toISOString();
  const result = await env.DB.prepare(
    `UPDATE items
     SET text = ?, level = ?, carrier = ?, updated_at = ?
     WHERE id = ?`
  ).bind(text, level, carrier, now, id).run();

  if (!result.success || !result.meta?.changes) {
    return withCors(json({ error: "not found" }, { status: 404 }));
  }

  return withCors(json({ ok: true }));
}

async function deleteItem(env, id) {
  const result = await env.DB.prepare("DELETE FROM items WHERE id = ?").bind(id).run();
  if (!result.success || !result.meta?.changes) {
    return withCors(json({ error: "not found" }, { status: 404 }));
  }
  return withCors(json({ ok: true }));
}

async function serveStatic(request, env) {
  const url = new URL(request.url);
  let pathname = url.pathname;
  if (pathname === "/") {
    pathname = "/index.html";
  }
  return env.ASSETS.fetch(new Request(new URL(pathname, url.origin), request));
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return withCors(new Response(null, { status: 204 }));
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/items" && request.method === "GET") {
      return listItems(env);
    }
    if (url.pathname === "/api/items" && request.method === "POST") {
      return createItem(request, env);
    }
    if (url.pathname.startsWith("/api/items/") && request.method === "PUT") {
      return updateItem(request, env, url.pathname.slice("/api/items/".length));
    }
    if (url.pathname.startsWith("/api/items/") && request.method === "DELETE") {
      return deleteItem(env, url.pathname.slice("/api/items/".length));
    }

    return serveStatic(request, env);
  },
};
