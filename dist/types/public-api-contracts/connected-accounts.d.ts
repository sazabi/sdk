import { z } from "zod";
export declare const ConnectedAccountProviderEnum: z.ZodEnum<{
    bitbucket: "bitbucket";
    discord: "discord";
    gitcafe: "gitcafe";
    github: "github";
    google: "google";
    linear: "linear";
    microsoft: "microsoft";
    slack: "slack";
}>;
export declare const BeginConnectedAccountConnectInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        bitbucket: "bitbucket";
        discord: "discord";
        gitcafe: "gitcafe";
        github: "github";
        google: "google";
        linear: "linear";
        microsoft: "microsoft";
        slack: "slack";
    }>;
}, z.core.$strip>;
export declare const BeginConnectedAccountConnectOutputSchema: z.ZodObject<{
    url: z.ZodString;
    attemptId: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>;
export type BeginConnectedAccountConnectInput = z.infer<typeof BeginConnectedAccountConnectInputSchema>;
export type BeginConnectedAccountConnectOutput = z.infer<typeof BeginConnectedAccountConnectOutputSchema>;
export declare const beginConnectedAccountConnect: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        bitbucket: "bitbucket";
        discord: "discord";
        gitcafe: "gitcafe";
        github: "github";
        google: "google";
        linear: "linear";
        microsoft: "microsoft";
        slack: "slack";
    }>;
}, z.core.$strip>, z.ZodObject<{
    url: z.ZodString;
    attemptId: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const ConnectedAccountConnectAttemptStatusEnum: z.ZodEnum<{
    completed: "completed";
    expired: "expired";
    failed: "failed";
    pending: "pending";
}>;
export declare const GetConnectedAccountConnectAttemptInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attemptId: z.ZodString;
}, z.core.$strip>;
export declare const GetConnectedAccountConnectAttemptOutputSchema: z.ZodObject<{
    status: z.ZodEnum<{
        completed: "completed";
        expired: "expired";
        failed: "failed";
        pending: "pending";
    }>;
    conflictPending: z.ZodOptional<z.ZodBoolean>;
    conflictDeclined: z.ZodOptional<z.ZodBoolean>;
    errorCode: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type GetConnectedAccountConnectAttemptInput = z.infer<typeof GetConnectedAccountConnectAttemptInputSchema>;
export type GetConnectedAccountConnectAttemptOutput = z.infer<typeof GetConnectedAccountConnectAttemptOutputSchema>;
export declare const getConnectedAccountConnectAttempt: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attemptId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodEnum<{
        completed: "completed";
        expired: "expired";
        failed: "failed";
        pending: "pending";
    }>;
    conflictPending: z.ZodOptional<z.ZodBoolean>;
    conflictDeclined: z.ZodOptional<z.ZodBoolean>;
    errorCode: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const ListConnectedAccountsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ConnectedAccountSchema: z.ZodObject<{
    connectionStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
    }, z.core.$strip>>>;
    recovery: z.ZodOptional<z.ZodObject<{
        action: z.ZodNullable<z.ZodEnum<{
            manage_installation: "manage_installation";
            manage_owner: "manage_owner";
            reconnect: "reconnect";
            review_setup: "review_setup";
            update_credentials: "update_credentials";
        }>>;
        canCheck: z.ZodBoolean;
        canDisconnect: z.ZodBoolean;
        target: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    id: z.ZodString;
    provider: z.ZodString;
    externalName: z.ZodNullable<z.ZodString>;
    externalLogin: z.ZodNullable<z.ZodString>;
    externalEmail: z.ZodNullable<z.ZodString>;
    connectedAt: z.ZodNullable<z.ZodString>;
    authMode: z.ZodNullable<z.ZodEnum<{
        oauth: "oauth";
        pat: "pat";
    }>>;
    prTokenPreference: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        connected_account: "connected_account";
        github_app: "github_app";
    }>>>;
    needsReconnect: z.ZodBoolean;
}, z.core.$strip>;
export declare const ListConnectedAccountsOutputSchema: z.ZodObject<{
    accounts: z.ZodArray<z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        }, z.core.$strip>>>;
        recovery: z.ZodOptional<z.ZodObject<{
            action: z.ZodNullable<z.ZodEnum<{
                manage_installation: "manage_installation";
                manage_owner: "manage_owner";
                reconnect: "reconnect";
                review_setup: "review_setup";
                update_credentials: "update_credentials";
            }>>;
            canCheck: z.ZodBoolean;
            canDisconnect: z.ZodBoolean;
            target: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        id: z.ZodString;
        provider: z.ZodString;
        externalName: z.ZodNullable<z.ZodString>;
        externalLogin: z.ZodNullable<z.ZodString>;
        externalEmail: z.ZodNullable<z.ZodString>;
        connectedAt: z.ZodNullable<z.ZodString>;
        authMode: z.ZodNullable<z.ZodEnum<{
            oauth: "oauth";
            pat: "pat";
        }>>;
        prTokenPreference: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            connected_account: "connected_account";
            github_app: "github_app";
        }>>>;
        needsReconnect: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListConnectedAccountsInput = z.infer<typeof ListConnectedAccountsInputSchema>;
export type ListConnectedAccountsOutput = z.infer<typeof ListConnectedAccountsOutputSchema>;
export type ConnectedAccount = z.infer<typeof ConnectedAccountSchema>;
export declare const listConnectedAccounts: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    accounts: z.ZodArray<z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        }, z.core.$strip>>>;
        recovery: z.ZodOptional<z.ZodObject<{
            action: z.ZodNullable<z.ZodEnum<{
                manage_installation: "manage_installation";
                manage_owner: "manage_owner";
                reconnect: "reconnect";
                review_setup: "review_setup";
                update_credentials: "update_credentials";
            }>>;
            canCheck: z.ZodBoolean;
            canDisconnect: z.ZodBoolean;
            target: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        id: z.ZodString;
        provider: z.ZodString;
        externalName: z.ZodNullable<z.ZodString>;
        externalLogin: z.ZodNullable<z.ZodString>;
        externalEmail: z.ZodNullable<z.ZodString>;
        connectedAt: z.ZodNullable<z.ZodString>;
        authMode: z.ZodNullable<z.ZodEnum<{
            oauth: "oauth";
            pat: "pat";
        }>>;
        prTokenPreference: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            connected_account: "connected_account";
            github_app: "github_app";
        }>>>;
        needsReconnect: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const DisconnectConnectedAccountInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        bitbucket: "bitbucket";
        discord: "discord";
        gitcafe: "gitcafe";
        github: "github";
        google: "google";
        linear: "linear";
        microsoft: "microsoft";
        slack: "slack";
    }>;
}, z.core.$strip>;
export declare const DisconnectConnectedAccountOutputSchema: z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>;
export type DisconnectConnectedAccountInput = z.infer<typeof DisconnectConnectedAccountInputSchema>;
export type DisconnectConnectedAccountOutput = z.infer<typeof DisconnectConnectedAccountOutputSchema>;
export declare const disconnectConnectedAccount: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        bitbucket: "bitbucket";
        discord: "discord";
        gitcafe: "gitcafe";
        github: "github";
        google: "google";
        linear: "linear";
        microsoft: "microsoft";
        slack: "slack";
    }>;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
export declare const UpdateConnectedAccountInputSchema: z.ZodObject<{
    prTokenPreference: z.ZodEnum<{
        connected_account: "connected_account";
        github_app: "github_app";
    }>;
    provider: z.ZodLiteral<"github">;
}, z.core.$strict>;
export declare const UpdateConnectedAccountOutputSchema: z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>;
export type UpdateConnectedAccountInput = z.infer<typeof UpdateConnectedAccountInputSchema>;
export type UpdateConnectedAccountOutput = z.infer<typeof UpdateConnectedAccountOutputSchema>;
export declare const updateConnectedAccount: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    prTokenPreference: z.ZodEnum<{
        connected_account: "connected_account";
        github_app: "github_app";
    }>;
    provider: z.ZodLiteral<"github">;
}, z.core.$strict>, z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
