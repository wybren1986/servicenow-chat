export interface Channel {
  sys_id: string
  name: string
  description: string
  type: 'public' | 'private' | 'dm'
  is_member: boolean
  is_owner: boolean
}

export interface Attachment {
  sys_id: string
  name: string
  size_bytes: number
  content_type: string
}

export interface Message {
  sys_id: string
  message: string
  created_on: string
  created_by: { sys_id: string; name: string }
  channel?: { sys_id: string; name: string }
  mentions: string[]
  reply_count: number
  is_thread_root: boolean
  attachments: Attachment[]
}

export interface User {
  sys_id: string
  name: string
  email: string
}
