import {
  Table,
  StringColumn,
  ReferenceColumn,
} from '@servicenow/sdk/core'

export const x_sofbv_comms_chat_message = Table({
  name: 'x_sofbv_comms_chat_message',
  label: 'Comms Message',
  schema: {
    message: StringColumn({ label: 'Message', maxLength: 4000 }),
    group: ReferenceColumn({
      label: 'Channel',
      referenceTable: 'live_group_profile',
    }),
    author: ReferenceColumn({
      label: 'Author',
      referenceTable: 'sys_user',
    }),
    parent_message: StringColumn({
      label: 'Parent Message',
      maxLength: 32,
    }),
    mentions: StringColumn({
      label: 'Mentions',
      maxLength: 1000,
    }),
  },
})
