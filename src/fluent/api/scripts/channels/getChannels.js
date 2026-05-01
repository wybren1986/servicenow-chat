(function(request, response) {
  var currentUserSysId = gs.getUserID();
  var channels = [];

  // Haal live_profile op voor huidige user
  var profileGr = new GlideRecord('live_profile');
  profileGr.addQuery('document', currentUserSysId);
  profileGr.query();
  var profileId = profileGr.next() ? profileGr.getUniqueValue() : null;

  // Publieke kanalen — altijd zichtbaar
  var pubGr = new GlideRecord('live_group_profile');
  pubGr.addQuery('type', 'public');
  pubGr.query();
  while (pubGr.next()) {
    channels.push({
      sys_id: pubGr.getUniqueValue(),
      name: pubGr.getValue('name'),
      description: pubGr.getValue('description'),
      type: 'public',
      is_member: false,
      is_owner: pubGr.getValue('sys_created_by') === gs.getUserName(),
    });
  }

  // Private kanalen + DMs — alleen als je lid bent
  if (profileId) {
    var memGr = new GlideRecord('live_group_member');
    memGr.addQuery('member', profileId);
    memGr.query();
    while (memGr.next()) {
      var groupGr = new GlideRecord('live_group_profile');
      if (groupGr.get(memGr.getValue('group'))) {
        var type = groupGr.getValue('type');
        if (type === 'private' || type === 'dm') {
          channels.push({
            sys_id: groupGr.getUniqueValue(),
            name: groupGr.getValue('name'),
            description: groupGr.getValue('description'),
            type: type,
            is_member: true,
            is_owner: groupGr.getValue('sys_created_by') === gs.getUserName(),
          });
        }
      }
    }

    // Markeer publieke kanalen waar je al lid van bent
    channels = channels.map(function(ch) {
      if (ch.is_member) return ch;
      var isMem = new GlideRecord('live_group_member');
      isMem.addQuery('group', ch.sys_id);
      isMem.addQuery('member', profileId);
      isMem.query();
      ch.is_member = isMem.next();
      // is_owner already set during initial push for public channels
      return ch;
    });
  }

  response.setBody(channels);
})(request, response);
