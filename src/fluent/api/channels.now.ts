import { RestApi } from '@servicenow/sdk/core'

RestApi({
  $id: Now.ID['comms-channels-api'],
  name: 'Comms Channels API',
  service_id: 'x_sofbv_comms_chat_channels',
  consumes: 'application/json',
  routes: [
    {
      $id: Now.ID['comms-get-channels'],
      name: 'get channels',
      method: 'GET',
      script: Now.include('./scripts/channels/getChannels.js'),
    },
    {
      $id: Now.ID['comms-create-channel'],
      name: 'create channel',
      method: 'POST',
      script: Now.include('./scripts/channels/createChannel.js'),
    },
    {
      $id: Now.ID['comms-update-channel'],
      name: 'update channel',
      method: 'PUT',
      path: '/{sys_id}',
      script: Now.include('./scripts/channels/updateChannel.js'),
    },
    {
      $id: Now.ID['comms-delete-channel'],
      name: 'delete channel',
      method: 'DELETE',
      path: '/{sys_id}',
      script: Now.include('./scripts/channels/deleteChannel.js'),
    },
  ],
})
