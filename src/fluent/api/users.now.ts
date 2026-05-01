import { RestApi } from '@servicenow/sdk/core'

RestApi({
  $id: Now.ID['comms-users-api'],
  name: 'Comms Users API',
  service_id: 'x_sofbv_comms_chat_users',
  consumes: 'application/json',
  routes: [
    {
      $id: Now.ID['comms-search-users'],
      name: 'search users',
      method: 'GET',
      script: Now.include('./scripts/users/getUsers.js'),
    },
  ],
})
