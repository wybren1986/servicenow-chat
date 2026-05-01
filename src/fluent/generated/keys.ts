import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '192af6c404974e17b0dc93f58a7cd325'
                    }
                    'comms-channels-api': {
                        table: 'sys_ws_definition'
                        id: 'df812af3760c446291dfcd3ed13a488b'
                    }
                    'comms-create-channel': {
                        table: 'sys_ws_operation'
                        id: '714ebfa40fef40958f28695cb1911770'
                    }
                    'comms-delete-channel': {
                        table: 'sys_ws_operation'
                        id: 'c7d8e9f0a1b2436c8d9e0f1a2b3c4d5e'
                    }
                    'comms-get-channels': {
                        table: 'sys_ws_operation'
                        id: '93a03c7c3cd8425fa8db12f086ea5ee4'
                    }
                    'comms-get-messages': {
                        table: 'sys_ws_operation'
                        id: 'b2f23658de914dc4a43a77780236c171'
                    }
                    'comms-messages-api': {
                        table: 'sys_ws_definition'
                        id: '1830c61d08854357a816ba27e9a928bf'
                    }
                    'comms-read-channels': {
                        table: 'sys_security_acl'
                        id: 'cbb40340097349a9b43a027313846ccf'
                    }
                    'comms-read-messages': {
                        table: 'sys_security_acl'
                        id: 'c9c43e40931144b6a24644c1e9bc31cc'
                    }
                    'comms-search-users': {
                        table: 'sys_ws_operation'
                        id: '480d6a9dace14a14aa2eebb8708e9cb6'
                    }
                    'comms-send-message': {
                        table: 'sys_ws_operation'
                        id: '44860e48e6b44d80a8a04b9ccee413ca'
                    }
                    'comms-update-channel': {
                        table: 'sys_ws_operation'
                        id: 'f3e2d1c0b9a8476f8e7d6c5b4a392847'
                    }
                    'comms-users-api': {
                        table: 'sys_ws_definition'
                        id: 'b5448de54fff4aaf94fdaa4831297790'
                    }
                    'comms-write-messages': {
                        table: 'sys_security_acl'
                        id: '3a0aaffaa98b48cd848add87e21347dd'
                    }
                    csp_live_group_member_create: {
                        table: 'sys_scope_privilege'
                        id: 'c0c7844eb6754221a2e84240484b8853'
                    }
                    csp_live_group_member_read: {
                        table: 'sys_scope_privilege'
                        id: 'bb57d560da5549bd87a801b6a9da9103'
                    }
                    csp_live_group_profile_create: {
                        table: 'sys_scope_privilege'
                        id: '6e632dfede6f418ba827877b84e7dee9'
                    }
                    csp_live_group_profile_read: {
                        table: 'sys_scope_privilege'
                        id: 'f0aa352b5ca1458a8ba72d54f5cf41c7'
                    }
                    csp_live_group_profile_write: {
                        table: 'sys_scope_privilege'
                        id: 'abb088b9c62443a0950f11e60ec9ed00'
                    }
                    csp_live_message_create: {
                        table: 'sys_scope_privilege'
                        id: '505a3e628ca24bc394df14b0858025e5'
                    }
                    csp_live_message_read: {
                        table: 'sys_scope_privilege'
                        id: '741523a6e2404e5d80ae9cbcbb2dfb81'
                    }
                    csp_live_message_write: {
                        table: 'sys_scope_privilege'
                        id: '627cf2aec0dc414e994c98e8c16f1ab1'
                    }
                    csp_live_profile_read: {
                        table: 'sys_scope_privilege'
                        id: 'f4d0c7b68a8b4ae6853291c237c98b0e'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b10cf77f6d7c4fd380aafb87420810c6'
                    }
                    'styles.css': {
                        table: 'sys_ux_theme_asset'
                        id: '9a07979fedbf446cb390abf022edd7e5'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '0c6dff3340c146acac59646419274025'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'parent_message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '103e8d7f23bc48b2b79cb64beafc5726'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'parent_message'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1c78e76401f1410e870624a12c57ccb4'
                        key: {
                            sys_security_acl: '3a0aaffaa98b48cd848add87e21347dd'
                            sys_user_role: {
                                id: '5208f40cad1240669d3182669bddc305'
                                key: {
                                    name: 'x_sofbv_comms_chat.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fd4849e4d824ef3b24205f6bb5b91a9'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4767f43339ef405991bf57c928452b92'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'mentions'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '47baac65d78e4db095dcd039a509512c'
                        deleted: true
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'u_parent_message'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '4997a922b33147e09888f758bc75fb9a'
                        key: {
                            name: 'x_sofbv_comms_chat_app.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4b969fb3a1c847baaba6d5021c7c7394'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5208f40cad1240669d3182669bddc305'
                        key: {
                            name: 'x_sofbv_comms_chat.user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56e7d0eedd7b49758d8bdb73cd2344e1'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'author'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '5ddb59eca7e04d15b2507319af5ad6d0'
                        key: {
                            name: 'x_sofbv_comms_chat/main'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5e18c685f1dc4ff693951b3a587c1d20'
                        key: {
                            sys_security_acl: 'c9c43e40931144b6a24644c1e9bc31cc'
                            sys_user_role: {
                                id: '5208f40cad1240669d3182669bddc305'
                                key: {
                                    name: 'x_sofbv_comms_chat.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5fdc30d306fe41f89293c356205db3de'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '63541b730ac84f14bc6677abf8ed8724'
                        key: {
                            application_file: '5ddb59eca7e04d15b2507319af5ad6d0'
                            source_artifact: '4997a922b33147e09888f758bc75fb9a'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '643e0e5dca194b96be505b37d546f10d'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'author'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '87779cf26ec9481e90abc19680c65f16'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '94dc338b775245f8876e607cc4bfa034'
                        key: {
                            application_file: 'd5bc4084841d436a8b4e71c00b149881'
                            source_artifact: '4997a922b33147e09888f758bc75fb9a'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96b85ac68f6a48bdaf6740ef8cec5cc2'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9e674b1d74664f399c4c2e775645777a'
                        key: {
                            sys_security_acl: 'cbb40340097349a9b43a027313846ccf'
                            sys_user_role: {
                                id: '5208f40cad1240669d3182669bddc305'
                                key: {
                                    name: 'x_sofbv_comms_chat.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f4bb6fd571d499fb6856fdcb7dde0d0'
                        deleted: true
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'u_parent_message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a5ce16a893d145e8994b1b15df281e26'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'mentions'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'c840fdcfc92e4aaea3edc7554b16acfc'
                        key: {
                            name: 'x_sofbv_comms_chat/main.js.map'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd3ef675d0dcd4d2c95f7b5772abd407d'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'd5bc4084841d436a8b4e71c00b149881'
                        key: {
                            endpoint: 'x_sofbv_comms_chat_app.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd8b476cd4584467fa0eda66844a78e8d'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                            element: 'group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd8dcc54482414094b7530fa5d9573849'
                        key: {
                            name: 'x_sofbv_comms_chat_message'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ef111ab432b849d2beb580640b6e0079'
                        key: {
                            application_file: 'c840fdcfc92e4aaea3edc7554b16acfc'
                            source_artifact: '4997a922b33147e09888f758bc75fb9a'
                        }
                    },
                ]
            }
        }
    }
}
