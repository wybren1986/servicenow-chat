(function(request, response) {
  var query = request.queryParams.q || '';

  var gr = new GlideRecord('sys_user');
  gr.addQuery('active', true);
  if (query) gr.addQuery('name', 'CONTAINS', query);
  gr.setLimit(10);
  gr.query();

  var users = [];
  while (gr.next()) {
    users.push({
      sys_id: gr.getUniqueValue(),
      name: gr.getValue('name'),
      email: gr.getValue('email'),
    });
  }

  response.setBody(users);
})(request, response);
