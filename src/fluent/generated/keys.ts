import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '6ac47da6949a4ec7a0b4b780d081cc17'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '745ae8edc9b644efadd0a6546e2fee8f'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '37a40c06cff3402f98dd1d2719e1b6ee'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: '829df2bc8a7c46de9c3288105755511f'
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: '893344b840cc49a588f01086bc6be82f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '0227fbf892314139b9b3a8e39b8284c4'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '1096bc0192f2423f8757cb1591a65838'
                    }
                }
            }
        }
    }
}
