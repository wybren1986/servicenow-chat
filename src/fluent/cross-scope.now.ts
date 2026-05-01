import { CrossScopePrivilege } from '@servicenow/sdk/core'

CrossScopePrivilege({
  $id: Now.ID['csp_live_message_read'],
  status: 'allowed',
  operation: 'read',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_message',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_message_create'],
  status: 'allowed',
  operation: 'create',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_message',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_message_write'],
  status: 'allowed',
  operation: 'write',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_message',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_group_profile_read'],
  status: 'allowed',
  operation: 'read',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_group_profile',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_group_profile_create'],
  status: 'allowed',
  operation: 'create',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_group_profile',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_group_profile_write'],
  status: 'allowed',
  operation: 'write',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_group_profile',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_group_member_read'],
  status: 'allowed',
  operation: 'read',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_group_member',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_group_member_create'],
  status: 'allowed',
  operation: 'create',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_group_member',
})

CrossScopePrivilege({
  $id: Now.ID['csp_live_profile_read'],
  status: 'allowed',
  operation: 'read',
  targetType: 'sys_db_object',
  targetScope: 'global',
  targetName: 'live_profile',
})
