import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import commsPage from '../../client/index.html'

UiPage({
  $id: Now.ID['comms-app-page'],
  endpoint: 'x_sofbv_comms_chat_app.do',
  description: 'Comms - interne teamchat',
  category: 'general',
  html: commsPage,
  direct: true,
})
