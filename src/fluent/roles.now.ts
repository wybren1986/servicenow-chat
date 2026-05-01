import { Role } from '@servicenow/sdk/core'

export const commsUser = Role({
  name: 'x_sofbv_comms_chat.user',
  description: 'Toegang tot Comms Chat',
})
