(function(request, response) {
  var parser = new global.JSON();
  var body = parser.decode(request.body.dataString);

  var channelId = body.channel;
  var text = body.message;
  var parentId = body.parent_message || null;
  var mentions = body.mentions || [];

  if (!channelId || !text) {
    response.setStatus(400);
    response.setBody({ error: 'channel en message zijn verplicht' });
    return;
  }

  var gr = new GlideRecord('x_sofbv_comms_chat_message');
  gr.initialize();
  gr.setValue('message', text);
  gr.setValue('group', channelId);
  gr.setValue('author', gs.getUserID());
  if (parentId) gr.setValue('parent_message', parentId);
  gr.setValue('mentions', JSON.stringify(mentions));

  var newId = gr.insert();

  if (!newId) {
    response.setStatus(500);
    response.setBody({
      error: 'Insert failed',
      lastError: gr.getLastErrorMessage ? gr.getLastErrorMessage() : 'unknown',
    });
    return;
  }

  response.setBody({ sys_id: '' + newId });
})(request, response);
