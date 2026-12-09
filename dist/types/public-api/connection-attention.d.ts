import { z } from "zod";
export declare const ListConnectionAttentionInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    scope: z.ZodDefault<z.ZodEnum<{
        organization: "organization";
        project: "project";
    }>>;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ListAccountConnectionAttentionInputSchema: z.ZodObject<{}, z.core.$strip>;
export declare const connectionsAttentionList: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    scope: z.ZodDefault<z.ZodEnum<{
        organization: "organization";
        project: "project";
    }>>;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            connected_account: "connected_account";
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            sandbox_cli: "sandbox_cli";
        }>;
        resourceId: z.ZodString;
        providerId: z.ZodString;
        scope: z.ZodObject<{
            kind: z.ZodEnum<{
                organization: "organization";
                project: "project";
                user: "user";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        id: z.ZodString;
        displayName: z.ZodString;
        status: z.ZodObject<{
            state: z.ZodEnum<{
                connected: "connected";
                connecting: "connecting";
                needs_attention: "needs_attention";
                needs_credentials: "needs_credentials";
                not_connected: "not_connected";
                update_permissions: "update_permissions";
            }>;
            reasonCode: z.ZodNullable<z.ZodEnum<{
                configuration_invalid: "configuration_invalid";
                credentials_rejected: "credentials_rejected";
                discovery_failed: "discovery_failed";
                health_check_failed: "health_check_failed";
                permissions_missing: "permissions_missing";
                recovery_required: "recovery_required";
                stream_failed: "stream_failed";
            }>>;
            checkedAt: z.ZodNullable<z.ZodString>;
            verification: z.ZodEnum<{
                unverified: "unverified";
                verified: "verified";
            }>;
        }, z.core.$strip>;
        remediationTarget: z.ZodObject<{
            kind: z.ZodEnum<{
                connected_account: "connected_account";
                integration: "integration";
                log_source: "log_source";
                mcp_connector: "mcp_connector";
                sandbox_cli: "sandbox_cli";
            }>;
            resourceId: z.ZodString;
            providerId: z.ZodString;
            scope: z.ZodObject<{
                kind: z.ZodEnum<{
                    organization: "organization";
                    project: "project";
                    user: "user";
                }>;
                id: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        pendingFeatures: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    total: z.ZodNumber;
    updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            connected_account: "connected_account";
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            sandbox_cli: "sandbox_cli";
        }>;
        resourceId: z.ZodString;
        providerId: z.ZodString;
        scope: z.ZodObject<{
            kind: z.ZodEnum<{
                organization: "organization";
                project: "project";
                user: "user";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        id: z.ZodString;
        displayName: z.ZodString;
        status: z.ZodObject<{
            state: z.ZodEnum<{
                connected: "connected";
                connecting: "connecting";
                needs_attention: "needs_attention";
                needs_credentials: "needs_credentials";
                not_connected: "not_connected";
                update_permissions: "update_permissions";
            }>;
            reasonCode: z.ZodNullable<z.ZodEnum<{
                configuration_invalid: "configuration_invalid";
                credentials_rejected: "credentials_rejected";
                discovery_failed: "discovery_failed";
                health_check_failed: "health_check_failed";
                permissions_missing: "permissions_missing";
                recovery_required: "recovery_required";
                stream_failed: "stream_failed";
            }>>;
            checkedAt: z.ZodNullable<z.ZodString>;
            verification: z.ZodEnum<{
                unverified: "unverified";
                verified: "verified";
            }>;
        }, z.core.$strip>;
        remediationTarget: z.ZodObject<{
            kind: z.ZodEnum<{
                connected_account: "connected_account";
                integration: "integration";
                log_source: "log_source";
                mcp_connector: "mcp_connector";
                sandbox_cli: "sandbox_cli";
            }>;
            resourceId: z.ZodString;
            providerId: z.ZodString;
            scope: z.ZodObject<{
                kind: z.ZodEnum<{
                    organization: "organization";
                    project: "project";
                    user: "user";
                }>;
                id: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        pendingFeatures: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>;
    coverage: z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            connected_account: "connected_account";
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            sandbox_cli: "sandbox_cli";
        }>;
        scope: z.ZodNullable<z.ZodObject<{
            kind: z.ZodEnum<{
                organization: "organization";
                project: "project";
                user: "user";
            }>;
            id: z.ZodString;
        }, z.core.$strip>>;
        state: z.ZodEnum<{
            complete: "complete";
            not_applicable: "not_applicable";
            unavailable: "unavailable";
        }>;
        canRetainPrevious: z.ZodBoolean;
    }, z.core.$strip>>;
    evaluatedAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const connectionsAccountAttentionList: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{}, z.core.$strip>, z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            connected_account: "connected_account";
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            sandbox_cli: "sandbox_cli";
        }>;
        resourceId: z.ZodString;
        providerId: z.ZodString;
        scope: z.ZodObject<{
            kind: z.ZodEnum<{
                organization: "organization";
                project: "project";
                user: "user";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        id: z.ZodString;
        displayName: z.ZodString;
        status: z.ZodObject<{
            state: z.ZodEnum<{
                connected: "connected";
                connecting: "connecting";
                needs_attention: "needs_attention";
                needs_credentials: "needs_credentials";
                not_connected: "not_connected";
                update_permissions: "update_permissions";
            }>;
            reasonCode: z.ZodNullable<z.ZodEnum<{
                configuration_invalid: "configuration_invalid";
                credentials_rejected: "credentials_rejected";
                discovery_failed: "discovery_failed";
                health_check_failed: "health_check_failed";
                permissions_missing: "permissions_missing";
                recovery_required: "recovery_required";
                stream_failed: "stream_failed";
            }>>;
            checkedAt: z.ZodNullable<z.ZodString>;
            verification: z.ZodEnum<{
                unverified: "unverified";
                verified: "verified";
            }>;
        }, z.core.$strip>;
        remediationTarget: z.ZodObject<{
            kind: z.ZodEnum<{
                connected_account: "connected_account";
                integration: "integration";
                log_source: "log_source";
                mcp_connector: "mcp_connector";
                sandbox_cli: "sandbox_cli";
            }>;
            resourceId: z.ZodString;
            providerId: z.ZodString;
            scope: z.ZodObject<{
                kind: z.ZodEnum<{
                    organization: "organization";
                    project: "project";
                    user: "user";
                }>;
                id: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        pendingFeatures: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    total: z.ZodNumber;
    updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            connected_account: "connected_account";
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            sandbox_cli: "sandbox_cli";
        }>;
        resourceId: z.ZodString;
        providerId: z.ZodString;
        scope: z.ZodObject<{
            kind: z.ZodEnum<{
                organization: "organization";
                project: "project";
                user: "user";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        id: z.ZodString;
        displayName: z.ZodString;
        status: z.ZodObject<{
            state: z.ZodEnum<{
                connected: "connected";
                connecting: "connecting";
                needs_attention: "needs_attention";
                needs_credentials: "needs_credentials";
                not_connected: "not_connected";
                update_permissions: "update_permissions";
            }>;
            reasonCode: z.ZodNullable<z.ZodEnum<{
                configuration_invalid: "configuration_invalid";
                credentials_rejected: "credentials_rejected";
                discovery_failed: "discovery_failed";
                health_check_failed: "health_check_failed";
                permissions_missing: "permissions_missing";
                recovery_required: "recovery_required";
                stream_failed: "stream_failed";
            }>>;
            checkedAt: z.ZodNullable<z.ZodString>;
            verification: z.ZodEnum<{
                unverified: "unverified";
                verified: "verified";
            }>;
        }, z.core.$strip>;
        remediationTarget: z.ZodObject<{
            kind: z.ZodEnum<{
                connected_account: "connected_account";
                integration: "integration";
                log_source: "log_source";
                mcp_connector: "mcp_connector";
                sandbox_cli: "sandbox_cli";
            }>;
            resourceId: z.ZodString;
            providerId: z.ZodString;
            scope: z.ZodObject<{
                kind: z.ZodEnum<{
                    organization: "organization";
                    project: "project";
                    user: "user";
                }>;
                id: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        pendingFeatures: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>;
    coverage: z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            connected_account: "connected_account";
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            sandbox_cli: "sandbox_cli";
        }>;
        scope: z.ZodNullable<z.ZodObject<{
            kind: z.ZodEnum<{
                organization: "organization";
                project: "project";
                user: "user";
            }>;
            id: z.ZodString;
        }, z.core.$strip>>;
        state: z.ZodEnum<{
            complete: "complete";
            not_applicable: "not_applicable";
            unavailable: "unavailable";
        }>;
        canRetainPrevious: z.ZodBoolean;
    }, z.core.$strip>>;
    evaluatedAt: z.ZodString;
}, z.core.$strip>, "api">;
