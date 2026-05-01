import { RestApi } from '@servicenow/sdk/core'

RestApi({
  $id: Now.ID['comms-messages-api'],
  name: 'Comms Messages API',
  service_id: 'x_sofbv_comms_chat_messages',
  consumes: 'application/json',
  routes: [
    {
      $id: Now.ID['comms-get-messages'],
      name: 'get messages',
      method: 'GET',
      script: Now.include('./scripts/messages/getMessages.js'),
    },
    {
      $id: Now.ID['comms-send-message'],
      name: 'send message',
      method: 'POST',
      script: Now.include('./scripts/messages/sendMessage.js'),
    },
  ],
})
