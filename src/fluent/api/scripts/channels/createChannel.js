(function(request, response) {
  var parser = new global.JSON();
  var body = parser.decode(request.body.dataString);
  var type = body.type || 'public';

  var gr = new GlideRecord('live_group_profile');
  gr.initialize();
  gr.setValue('name', body.name);
  gr.setValue('description', body.description || '');
  gr.setValue('type', type);
  var newId = gr.insert();

  // Voeg aanmaker toe als lid
  var currentUserSysId = gs.getUserID();
  var profileGr = new GlideRecord('live_profile');
  profileGr.addQuery('document', currentUserSysId);
  profileGr.query();
  if (profileGr.next()) {
    var memberGr = new GlideRecord('live_group_member');
    memberGr.initialize();
    memberGr.setValue('group', newId);
    memberGr.setValue('member', profileGr.getUniqueValue());
    memberGr.insert();
  }

  // Bij DM: voeg ook de andere persoon toe
  if (type === 'dm' && body.target_user_id) {
    var targetProfile = new GlideRecord('live_profile');
    targetProfile.addQuery('document', body.target_user_id);
    targetProfile.query();
    if (targetProfile.next()) {
      var dmMember = new GlideRecord('live_group_member');
      dmMember.initialize();
      dmMember.setValue('group', newId);
      dmMember.setValue('member', targetProfile.getUniqueValue());
      dmMember.insert();
    }
  }

  response.setBody({ sys_id: newId });
})(request, response);
