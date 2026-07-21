const SUPABASE_URL = "https://nurbsjrpjjreknikapfp.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51cmJzanJwampyZWtuaWthcGZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExMDgzNjEsImV4cCI6MjA5NjY4NDM2MX0.WZzTz_espLdls-6gnpX_Fb0xb8Y6WzW0FaYdvEfXfZ8";

// Vrais noms des tables (en anglais dans Supabase)
const T = {
  users:     "users",
  creators:  "creators",
  merchants: "merchants",
  messages:  "message",
  projects:  "projects",
};

const headers = (token) => ({
  "Content-Type": "application/json",
  "apikey": SUPABASE_ANON_KEY,
  "Authorization": `Bearer ${token || SUPABASE_ANON_KEY}`,
});

// ─── AUTH ─────────────────────────────────────────────────────────────────────

export async function signUp({ email, password, name, city, type }) {
  const authRes = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "apikey": SUPABASE_ANON_KEY },
    body: JSON.stringify({ email, password, data: { name, city, type } }),
  });
  const authData = await authRes.json();
  if (authData.error) throw new Error(authData.error.message || authData.msg);
  const token  = authData.access_token;
  const userId = authData.user?.id;

  if (token) {
    await fetch(`${SUPABASE_URL}/rest/v1/${T.users}`, {
      method: "POST",
      headers: { ...headers(token), "Prefer": "return=minimal" },
      body: JSON.stringify({ email, name, city, type }),
    });
  }
  return { user: authData.user, token };
}

export async function signIn({ email, password }) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "apikey": SUPABASE_ANON_KEY },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || data.error_description);
  return { user: data.user, token: data.access_token };
}

export async function signOut(token) {
  await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
    method: "POST",
    headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": `Bearer ${token}` },
  });
}

// ─── USERS ────────────────────────────────────────────────────────────────────

export async function getUser(userId, token) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${T.users}?id=eq.${userId}&select=*`, {
    headers: headers(token),
  });
  const data = await res.json();
  return data[0] || null;
}

export async function updateUser(userId, updates, token) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${T.users}?id=eq.${userId}`, {
    method: "PATCH",
    headers: { ...headers(token), "Prefer": "return=minimal" },
    body: JSON.stringify(updates),
  });
  return res.ok;
}

// ─── CREATORS ─────────────────────────────────────────────────────────────────

export async function getCreators() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${T.creators}?select=*`, {
    headers: headers(null),
  });
  return res.json();
}

export async function upsertCreator(profile, token) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${T.creators}`, {
    method: "POST",
    headers: { ...headers(token), "Prefer": "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(profile),
  });
  return res.ok;
}

// ─── MERCHANTS ────────────────────────────────────────────────────────────────

export async function getMerchants() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${T.merchants}?select=*`, {
    headers: headers(null),
  });
  return res.json();
}

export async function upsertMerchant(profile, token) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${T.merchants}`, {
    method: "POST",
    headers: { ...headers(token), "Prefer": "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(profile),
  });
  return res.ok;
}

// ─── MESSAGES ────────────────────────────────────────────────────────────────

export async function getMessages(conversationId, token) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${T.messages}?conversation_id=eq.${conversationId}&order=created_at.asc&select=*`, {
    headers: headers(token),
  });
  return res.json();
}

export async function sendMessage({ conversationId, senderId, receiverId, text }, token) {
  await fetch(`${SUPABASE_URL}/rest/v1/${T.messages}`, {
    method: "POST",
    headers: { ...headers(token), "Prefer": "return=minimal" },
    body: JSON.stringify({ conversation_id: conversationId, sender_id: senderId, receiver_id: receiverId, text, read: false }),
  });
}

// ─── SESSION ─────────────────────────────────────────────────────────────────

export function saveSession(user, token) {
  localStorage.setItem("kreavo_user", JSON.stringify(user));
  localStorage.setItem("kreavo_token", token);
}

export function loadSession() {
  try {
    const user  = JSON.parse(localStorage.getItem("kreavo_user"));
    const token = localStorage.getItem("kreavo_token");
    return user && token ? { user, token } : null;
  } catch { return null; }
}

export function clearSession() {
  localStorage.removeItem("kreavo_user");
  localStorage.removeItem("kreavo_token");
}

// ─── STORAGE (Upload photos portfolio) ───────────────────────────────────────

export async function uploadPhoto(file, userId, token) {
  const ext = file.name.split(".").pop();
  const path = `${userId}/${Date.now()}.${ext}`;

  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/portfolio/${path}`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${token}`,
      "Content-Type": file.type,
      "x-upsert": "true",
    },
    body: file,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Erreur upload");
  }

  // Retourne l'URL publique
  const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/portfolio/${path}`;
  return publicUrl;
}

export async function getPortfolio(userId) {
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/list/portfolio/${userId}`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ limit: 50, offset: 0 }),
  });
  const files = await res.json();
  if (!Array.isArray(files)) return [];
  return files.map(f => ({
    url: `${SUPABASE_URL}/storage/v1/object/public/portfolio/${userId}/${f.name}`,
    name: f.name,
    created_at: f.created_at,
  }));
}

export async function deletePhoto(userId, fileName, token) {
  await fetch(`${SUPABASE_URL}/storage/v1/object/portfolio`, {
    method: "DELETE",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prefixes: [`${userId}/${fileName}`] }),
  });
}

// ─── CONVERSATIONS ────────────────────────────────────────────────────────────

export async function getConversations(userId, token) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/message?or=(sender_id.eq.${userId},receiver_id.eq.${userId})&order=created_at.desc&select=*`,
    { headers: headers(token) }
  );
  const data = await res.json();
  if (!Array.isArray(data)) return [];

  // Grouper par conversation_id
  const convMap = {};
  data.forEach(m => {
    const cid = m.conversation_id;
    if (!convMap[cid]) convMap[cid] = { id: cid, messages: [], unread: 0 };
    convMap[cid].messages.push(m);
    if (!m.read && m.receiver_id === userId) convMap[cid].unread++;
  });
  return Object.values(convMap);
}

export async function getConvMessages(conversationId, token) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/message?conversation_id=eq.${conversationId}&order=created_at.asc&select=*`,
    { headers: headers(token) }
  );
  return res.json();
}

export async function createMessage({ conversationId, senderId, receiverId, text }, token) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/message`, {
    method: "POST",
    headers: { ...headers(token), "Prefer": "return=representation" },
    body: JSON.stringify({
      conversation_id: conversationId,
      sender_id: senderId,
      receiver_id: receiverId,
      text,
      read: false,
    }),
  });
  return res.json();
}

export async function markAsRead(conversationId, userId, token) {
  await fetch(
    `${SUPABASE_URL}/rest/v1/message?conversation_id=eq.${conversationId}&receiver_id=eq.${userId}&read=eq.false`,
    {
      method: "PATCH",
      headers: { ...headers(token), "Prefer": "return=minimal" },
      body: JSON.stringify({ read: true }),
    }
  );
}
