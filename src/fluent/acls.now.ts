import { Acl } from '@servicenow/sdk/core'
import { commsUser } from './roles.now'

Acl({
  $id: Now.ID['comms-read-messages'],
  type: 'record',
  table: 'live_message',
  operation: 'read',
  roles: [commsUser],
})

Acl({
  $id: Now.ID['comms-write-messages'],
  type: 'record',
  table: 'live_message',
  operation: 'create',
  roles: [commsUser],
})

Acl({
  $id: Now.ID['comms-read-channels'],
  type: 'record',
  table: 'live_group_profile',
  operation: 'read',
  roles: [commsUser],
})
