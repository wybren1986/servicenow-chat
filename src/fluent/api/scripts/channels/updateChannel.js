(function(request, response) {
  var channelId = request.pathParams.sys_id;
  var body = request.body.data;

  if (!channelId) {
    response.setStatus(400);
    response.setBody({ error: 'Missing channel id' });
    return;
  }

  var gr = new GlideRecord('live_group_profile');
  if (!gr.get(channelId)) {
    response.setStatus(404);
    response.setBody({ error: 'Channel not found' });
    return;
  }

  // Only the creator can rename/update the channel
  if (gr.getValue('sys_created_by') !== gs.getUserName()) {
    response.setStatus(403);
    response.setBody({ error: 'Only the channel creator can update this channel' });
    return;
  }

  if (body.name) {
    gr.setValue('name', body.name);
  }
  if (typeof body.description === 'string') {
    gr.setValue('description', body.description);
  }
  gr.update();

  response.setBody({
    sys_id: gr.getUniqueValue(),
    name: gr.getValue('name'),
    description: gr.getValue('description'),
    type: gr.getValue('type'),
  });
})(request, response);
