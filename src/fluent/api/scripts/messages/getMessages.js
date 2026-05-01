(function(request, response) {
  var channelId = request.queryParams.channel;
  var after = request.queryParams.after;
  var parentId = request.queryParams.thread;
  var mentionsMe = request.queryParams.mentions_me === 'true';

  if (!mentionsMe && !channelId) {
    response.setStatus(400);
    response.setBody({ error: 'channel parameter required' });
    return;
  }

  var gr = new GlideRecord('x_sofbv_comms_chat_message');

  if (mentionsMe) {
    gr.addQuery('mentions', 'CONTAINS', gs.getUserID());
    gr.addNullQuery('parent_message');
  } else {
    gr.addQuery('group', channelId);
    if (parentId) {
      gr.addQuery('parent_message', parentId);
    } else {
      gr.addNullQuery('parent_message');
    }
  }

  if (after) {
    gr.addQuery('sys_created_on', '>', after);
  }

  gr.orderBy('sys_created_on');
  gr.setLimit(50);
  gr.query();

  var messages = [];
  var msgIds = [];

  while (gr.next()) {
    var mentions = [];
    try { mentions = JSON.parse(gr.getValue('mentions') || '[]'); } catch(e) {}

    var threadCount = new GlideAggregate('x_sofbv_comms_chat_message');
    threadCount.addQuery('parent_message', gr.getUniqueValue());
    threadCount.addAggregate('COUNT');
    threadCount.query();
    var replyCount = threadCount.next() ? parseInt(threadCount.getAggregate('COUNT')) : 0;

    var msgId = gr.getUniqueValue();
    msgIds.push(msgId);

    messages.push({
      sys_id: msgId,
      message: gr.getValue('message'),
      created_on: gr.getValue('sys_created_on'),
      created_by: {
        sys_id: gr.getValue('author') || '',
        name: gr.getDisplayValue('author') || 'Onbekend',
      },
      channel: {
        sys_id: gr.getValue('group') || '',
        name: gr.getDisplayValue('group') || '',
      },
      mentions: mentions,
      reply_count: replyCount,
      is_thread_root: replyCount > 0,
      attachments: [],
    });
  }

  // Batch-fetch attachments for all messages
  if (msgIds.length > 0) {
    var attachMap = {};
    var attachGr = new GlideRecord('sys_attachment');
    attachGr.addQuery('table_name', 'x_sofbv_comms_chat_message');
    attachGr.addQuery('table_sys_id', 'IN', msgIds.join(','));
    attachGr.query();
    while (attachGr.next()) {
      var tid = attachGr.getValue('table_sys_id');
      if (!attachMap[tid]) attachMap[tid] = [];
      attachMap[tid].push({
        sys_id: attachGr.getUniqueValue(),
        name: attachGr.getValue('file_name'),
        size_bytes: parseInt(attachGr.getValue('size_bytes')) || 0,
        content_type: attachGr.getValue('content_type'),
      });
    }
    for (var i = 0; i < messages.length; i++) {
      messages[i].attachments = attachMap[messages[i].sys_id] || [];
    }
  }

  response.setBody(messages);
})(request, response);
