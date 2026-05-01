(function(request, response) {
  var channelId = request.pathParams.sys_id;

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

  // Only the creator can delete the channel
  if (gr.getValue('sys_created_by') !== gs.getUserName()) {
    response.setStatus(403);
    response.setBody({ error: 'Only the channel creator can delete this channel' });
    return;
  }

  // Delete all messages in this channel
  var msgGr = new GlideRecord('x_sofbv_comms_chat_message');
  msgGr.addQuery('group', channelId);
  msgGr.deleteMultiple();

  // Delete member records
  var memGr = new GlideRecord('live_group_member');
  memGr.addQuery('group', channelId);
  memGr.deleteMultiple();

  // Delete the channel itself
  gr.delete();

  response.setStatus(200);
  response.setBody({ deleted: channelId });
})(request, response);
