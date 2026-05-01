declare global {
  interface Window {
    g_ck: string
  }
}

const BASE = '/api/x_sofbv_comms_chat'

async function get(path: string) {
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',
    headers: { 'Accept': 'application/json' },
  })
  const json = await res.json()
  if (!res.ok) console.error(`GET ${path}`, res.status, json)
  return json
}

async function put(path: string, body: object) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'X-UserToken': window.g_ck,
    },
    body: JSON.stringify(body),
  })
  const json = await res.json()
  if (!res.ok) console.error(`PUT ${path}`, res.status, json)
  return json
}

async function del(path: string) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'DELETE',
    credentials: 'include',
    headers: {
      'Accept': 'application/json',
      'X-UserToken': window.g_ck,
    },
  })
  if (!res.ok) {
    const json = await res.json().catch(() => ({}))
    console.error(`DELETE ${path}`, res.status, json)
  }
  return res.ok
}

async function post(path: string, body: object) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'X-UserToken': window.g_ck,
    },
    body: JSON.stringify(body),
  })
  const json = await res.json()
  if (!res.ok) console.error(`POST ${path}`, res.status, json)
  return json
}

export const api = {
  getChannels: () => get('/x_sofbv_comms_chat_channels').then(r => r.result),
  createChannel: (body: object) => post('/x_sofbv_comms_chat_channels', body).then(r => r.result),
  getMessages: (channelId: string, after?: string, threadId?: string) => {
    const params = new URLSearchParams({ channel: channelId })
    if (after) params.set('after', after)
    if (threadId) params.set('thread', threadId)
    return get(`/x_sofbv_comms_chat_messages?${params}`).then(r => r.result)
  },
  sendMessage: (body: object) =>
    post('/x_sofbv_comms_chat_messages', body).then(r => r.result as { sys_id: string }),
  updateChannel: (id: string, body: { name?: string; description?: string }) =>
    put(`/x_sofbv_comms_chat_channels/${id}`, body).then(r => r.result),
  deleteChannel: (id: string) =>
    del(`/x_sofbv_comms_chat_channels/${id}`),
  getMentions: () =>
    get('/x_sofbv_comms_chat_messages?mentions_me=true').then(r => r.result),
  searchUsers: (q: string) =>
    get(`/x_sofbv_comms_chat_users?q=${encodeURIComponent(q)}`).then(r => r.result),

  uploadAttachment: async (messageSysId: string, file: File): Promise<boolean> => {
    const form = new FormData()
    form.append('table_name', 'x_sofbv_comms_chat_message')
    form.append('table_sys_id', messageSysId)
    form.append('uploadFile', file, file.name)
    const res = await fetch('/api/now/attachment/upload', {
      method: 'POST',
      credentials: 'include',
      headers: { 'X-UserToken': window.g_ck },
      body: form,
    })
    if (!res.ok) console.error('Attachment upload failed', res.status)
    return res.ok
  },
}
