import { z } from "zod";
/**
 * First-party integration providers, mirroring the `integration_provider`
 * database enum and the `@sazabi/integrations` registry. Kept inline so this
 * isomorphic contract package does not pull in the server-only integrations
 * package (which imports Node crypto and database access).
 */
export declare const INTEGRATION_PROVIDER_VALUES: readonly ["slack", "github", "linear", "pagerduty", "rootly", "better_stack", "incident_io", "webhook", "teams", "discord", "discord_bot", "bitbucket", "jira", "gitcafe", "cursor", "devin", "capy", "warp", "replicas", "claude", "codex", "hoplite", "tembo"];
export declare const IntegrationProviderEnum: z.ZodEnum<{
    better_stack: "better_stack";
    bitbucket: "bitbucket";
    capy: "capy";
    claude: "claude";
    codex: "codex";
    cursor: "cursor";
    devin: "devin";
    discord: "discord";
    discord_bot: "discord_bot";
    gitcafe: "gitcafe";
    github: "github";
    hoplite: "hoplite";
    incident_io: "incident_io";
    jira: "jira";
    linear: "linear";
    pagerduty: "pagerduty";
    replicas: "replicas";
    rootly: "rootly";
    slack: "slack";
    teams: "teams";
    tembo: "tembo";
    warp: "warp";
    webhook: "webhook";
}>;
/** Auth flow a provider uses to connect. */
export declare const IntegrationAuthTypeEnum: z.ZodEnum<{
    api_key: "api_key";
    app_installation: "app_installation";
    oauth: "oauth";
}>;
/** Capabilities an integration exposes once connected. */
export declare const IntegrationCapabilityEnum: z.ZodEnum<{
    alert_routing: "alert_routing";
    code_search: "code_search";
    health_check: "health_check";
    inbound_webhooks: "inbound_webhooks";
    messaging: "messaging";
}>;
/** Lifecycle status of a connection. */
export declare const IntegrationConnectionStatusEnum: z.ZodEnum<{
    connected: "connected";
    error: "error";
    pending: "pending";
    revoked: "revoked";
}>;
/** Health-check status of a connection. */
export declare const IntegrationHealthStatusEnum: z.ZodEnum<{
    healthy: "healthy";
    unhealthy: "unhealthy";
    unknown: "unknown";
}>;
export declare const startCodexDeviceLogin: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodString;
    projectId: z.ZodString;
    accountLabel: z.ZodOptional<z.ZodString>;
    reconnectConnectionId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    loginId: z.ZodString;
    status: z.ZodLiteral<"code_shown">;
    verificationUrl: z.ZodString;
    userCode: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const getCodexDeviceLoginStatus: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodString;
    loginId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodEnum<{
        approved: "approved";
        code_shown: "code_shown";
        expired: "expired";
        failed: "failed";
        rejected_device_auth_disabled: "rejected_device_auth_disabled";
    }>;
    verificationUrl: z.ZodOptional<z.ZodString>;
    userCode: z.ZodOptional<z.ZodString>;
    expiresAt: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodOptional<z.ZodString>;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const completeCodexDeviceLogin: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodString;
    loginId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
}, z.core.$strip>, "api">;
export declare const createCodexAccessTokenConnection: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodString;
    projectId: z.ZodString;
    accessToken: z.ZodString;
    accountLabel: z.ZodOptional<z.ZodString>;
    reconnectConnectionId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
}, z.core.$strip>, "api">;
export declare const startClaudeOAuthLogin: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodString;
    projectId: z.ZodString;
    accountLabel: z.ZodOptional<z.ZodString>;
    reconnectConnectionId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    loginId: z.ZodString;
    authorizationUrl: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const completeClaudeOAuthLogin: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodString;
    loginId: z.ZodString;
    code: z.ZodString;
    state: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
}, z.core.$strip>, "api">;
/**
 * One credential field an `api_key` provider accepts at connect time,
 * derived server-side from the provider definition so clients stay
 * schema-free.
 */
export declare const IntegrationCredentialFieldSchema: z.ZodObject<{
    name: z.ZodString;
    label: z.ZodString;
    required: z.ZodBoolean;
    secret: z.ZodBoolean;
    description: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
/**
 * One available integration provider in the catalog, with the connection count
 * for the current organization. Contains no secrets.
 */
export declare const IntegrationProviderSchema: z.ZodObject<{
    id: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
    name: z.ZodString;
    description: z.ZodString;
    authType: z.ZodEnum<{
        api_key: "api_key";
        app_installation: "app_installation";
        oauth: "oauth";
    }>;
    capabilities: z.ZodArray<z.ZodEnum<{
        alert_routing: "alert_routing";
        code_search: "code_search";
        health_check: "health_check";
        inbound_webhooks: "inbound_webhooks";
        messaging: "messaging";
    }>>;
    connectionCount: z.ZodNumber;
    credentialFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        label: z.ZodString;
        required: z.ZodBoolean;
        secret: z.ZodBoolean;
        description: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>>;
    browserConnectSupported: z.ZodBoolean;
}, z.core.$strip>;
/**
 * One integration connection record. Only non-secret fields are exposed;
 * encrypted credentials are never returned.
 */
export declare const IntegrationConnectionSchema: z.ZodObject<{
    connectionStatus: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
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
    provider: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
    displayName: z.ZodNullable<z.ZodString>;
    distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodEnum<{
        connected: "connected";
        error: "error";
        pending: "pending";
        revoked: "revoked";
    }>;
    isActive: z.ZodBoolean;
    needsAttention: z.ZodBoolean;
    metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    healthStatus: z.ZodEnum<{
        healthy: "healthy";
        unhealthy: "unhealthy";
        unknown: "unknown";
    }>;
    healthMessage: z.ZodNullable<z.ZodString>;
    healthCheckedAt: z.ZodNullable<z.ZodString>;
    healthConsecutiveFailures: z.ZodNumber;
    connectedBy: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>;
export declare const ExternalIdentityJitPolicySchema: z.ZodObject<{
    organizationEnabled: z.ZodBoolean;
    connectionEnabled: z.ZodBoolean;
    effectiveEnabled: z.ZodBoolean;
}, z.core.$strip>;
export declare const ListIntegrationProvidersInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ListIntegrationProvidersInput = z.infer<typeof ListIntegrationProvidersInputSchema>;
export declare const ListIntegrationProvidersOutputSchema: z.ZodObject<{
    providers: z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        name: z.ZodString;
        description: z.ZodString;
        authType: z.ZodEnum<{
            api_key: "api_key";
            app_installation: "app_installation";
            oauth: "oauth";
        }>;
        capabilities: z.ZodArray<z.ZodEnum<{
            alert_routing: "alert_routing";
            code_search: "code_search";
            health_check: "health_check";
            inbound_webhooks: "inbound_webhooks";
            messaging: "messaging";
        }>>;
        connectionCount: z.ZodNumber;
        credentialFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            label: z.ZodString;
            required: z.ZodBoolean;
            secret: z.ZodBoolean;
            description: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>>;
        browserConnectSupported: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListIntegrationProvidersOutput = z.infer<typeof ListIntegrationProvidersOutputSchema>;
export declare const listIntegrationProviders: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    providers: z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        name: z.ZodString;
        description: z.ZodString;
        authType: z.ZodEnum<{
            api_key: "api_key";
            app_installation: "app_installation";
            oauth: "oauth";
        }>;
        capabilities: z.ZodArray<z.ZodEnum<{
            alert_routing: "alert_routing";
            code_search: "code_search";
            health_check: "health_check";
            inbound_webhooks: "inbound_webhooks";
            messaging: "messaging";
        }>>;
        connectionCount: z.ZodNumber;
        credentialFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            label: z.ZodString;
            required: z.ZodBoolean;
            secret: z.ZodBoolean;
            description: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>>;
        browserConnectSupported: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const ListIntegrationConnectionsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodOptional<z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>>;
}, z.core.$strip>;
export declare const ListIntegrationConnectionsOutputSchema: z.ZodObject<{
    connections: z.ZodArray<z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListIntegrationConnectionsInput = z.infer<typeof ListIntegrationConnectionsInputSchema>;
export type ListIntegrationConnectionsOutput = z.infer<typeof ListIntegrationConnectionsOutputSchema>;
export declare const listIntegrationConnections: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodOptional<z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>>;
}, z.core.$strip>, z.ZodObject<{
    connections: z.ZodArray<z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const ListCodingAgentRepositoriesInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export declare const CodingAgentRepositorySchema: z.ZodObject<{
    url: z.ZodString;
    fullName: z.ZodString;
    defaultBranch: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const ListCodingAgentRepositoriesOutputSchema: z.ZodObject<{
    repositories: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        fullName: z.ZodString;
        defaultBranch: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListCodingAgentRepositoriesInput = z.infer<typeof ListCodingAgentRepositoriesInputSchema>;
export type ListCodingAgentRepositoriesOutput = z.infer<typeof ListCodingAgentRepositoriesOutputSchema>;
export declare const listCodingAgentRepositories: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    repositories: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        fullName: z.ZodString;
        defaultBranch: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const CodingAgentEnvironmentSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodNullable<z.ZodString>;
    scope: z.ZodEnum<{
        personal: "personal";
        team: "team";
    }>;
    defaultBranch: z.ZodNullable<z.ZodString>;
    repositories: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        fullName: z.ZodString;
    }, z.core.$strip>>;
    readiness: z.ZodObject<{
        ready: z.ZodBoolean;
        reason: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const ListCodingAgentEnvironmentsOutputSchema: z.ZodObject<{
    supported: z.ZodBoolean;
    environments: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
        scope: z.ZodEnum<{
            personal: "personal";
            team: "team";
        }>;
        defaultBranch: z.ZodNullable<z.ZodString>;
        repositories: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            fullName: z.ZodString;
        }, z.core.$strip>>;
        readiness: z.ZodObject<{
            ready: z.ZodBoolean;
            reason: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CodingAgentEnvironment = z.infer<typeof CodingAgentEnvironmentSchema>;
export type ListCodingAgentEnvironmentsOutput = z.infer<typeof ListCodingAgentEnvironmentsOutputSchema>;
export declare const listCodingAgentEnvironments: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    supported: z.ZodBoolean;
    environments: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
        scope: z.ZodEnum<{
            personal: "personal";
            team: "team";
        }>;
        defaultBranch: z.ZodNullable<z.ZodString>;
        repositories: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            fullName: z.ZodString;
        }, z.core.$strip>>;
        readiness: z.ZodObject<{
            ready: z.ZodBoolean;
            reason: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const GetIntegrationConnectionInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export declare const GetIntegrationConnectionOutputSchema: z.ZodObject<{
    connection: z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetIntegrationConnectionInput = z.infer<typeof GetIntegrationConnectionInputSchema>;
export type GetIntegrationConnectionOutput = z.infer<typeof GetIntegrationConnectionOutputSchema>;
export declare const getIntegrationConnection: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connection: z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const CreateIntegrationConnectionInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
    displayName: z.ZodOptional<z.ZodString>;
    credentials: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>;
export declare const CreateIntegrationConnectionOutputSchema: z.ZodObject<{
    connection: z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export type CreateIntegrationConnectionInput = z.infer<typeof CreateIntegrationConnectionInputSchema>;
export type CreateIntegrationConnectionOutput = z.infer<typeof CreateIntegrationConnectionOutputSchema>;
export declare const createIntegrationConnection: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
    displayName: z.ZodOptional<z.ZodString>;
    credentials: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>, z.ZodObject<{
    connection: z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const BeginIntegrationConnectInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
    displayName: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    reconnectConnectionId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const createChannelCatalogRefresh: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        microsoftTeams: "microsoftTeams";
        slack: "slack";
    }>;
    force: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodEnum<{
        coalesced: "coalesced";
        deferred: "deferred";
        fresh: "fresh";
        started: "started";
    }>;
    retryAfterMs: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>, "api">;
export declare const BeginIntegrationConnectOutputSchema: z.ZodObject<{
    url: z.ZodString;
    attemptId: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>;
export type BeginIntegrationConnectInput = z.infer<typeof BeginIntegrationConnectInputSchema>;
export type BeginIntegrationConnectOutput = z.infer<typeof BeginIntegrationConnectOutputSchema>;
export declare const beginIntegrationConnect: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
    displayName: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    reconnectConnectionId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    url: z.ZodString;
    attemptId: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const IntegrationConnectAttemptStatusEnum: z.ZodEnum<{
    completed: "completed";
    expired: "expired";
    failed: "failed";
    not_connected: "not_connected";
    pending: "pending";
}>;
export declare const GetIntegrationConnectAttemptInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attemptId: z.ZodString;
}, z.core.$strip>;
export declare const GetIntegrationConnectAttemptOutputSchema: z.ZodObject<{
    status: z.ZodEnum<{
        completed: "completed";
        expired: "expired";
        failed: "failed";
        not_connected: "not_connected";
        pending: "pending";
    }>;
    conflictPending: z.ZodOptional<z.ZodBoolean>;
    errorCode: z.ZodNullable<z.ZodString>;
    connection: z.ZodOptional<z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GetIntegrationConnectAttemptInput = z.infer<typeof GetIntegrationConnectAttemptInputSchema>;
export type GetIntegrationConnectAttemptOutput = z.infer<typeof GetIntegrationConnectAttemptOutputSchema>;
export declare const getIntegrationConnectAttempt: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attemptId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodEnum<{
        completed: "completed";
        expired: "expired";
        failed: "failed";
        not_connected: "not_connected";
        pending: "pending";
    }>;
    conflictPending: z.ZodOptional<z.ZodBoolean>;
    errorCode: z.ZodNullable<z.ZodString>;
    connection: z.ZodOptional<z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const DisconnectIntegrationConnectionInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export declare const DisconnectIntegrationConnectionOutputSchema: z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>;
export type DisconnectIntegrationConnectionInput = z.infer<typeof DisconnectIntegrationConnectionInputSchema>;
export type DisconnectIntegrationConnectionOutput = z.infer<typeof DisconnectIntegrationConnectionOutputSchema>;
export declare const disconnectIntegrationConnection: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
export declare const UpdateIntegrationConnectionCredentialsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    projectId: z.ZodOptional<z.ZodString>;
    credentials: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>;
export declare const UpdateIntegrationConnectionCredentialsOutputSchema: z.ZodObject<{
    connection: z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateIntegrationConnectionCredentialsInput = z.infer<typeof UpdateIntegrationConnectionCredentialsInputSchema>;
export type UpdateIntegrationConnectionCredentialsOutput = z.infer<typeof UpdateIntegrationConnectionCredentialsOutputSchema>;
export declare const updateIntegrationConnectionCredentials: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    projectId: z.ZodOptional<z.ZodString>;
    credentials: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>, z.ZodObject<{
    connection: z.ZodObject<{
        connectionStatus: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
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
        provider: z.ZodEnum<{
            better_stack: "better_stack";
            bitbucket: "bitbucket";
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            discord: "discord";
            discord_bot: "discord_bot";
            gitcafe: "gitcafe";
            github: "github";
            hoplite: "hoplite";
            incident_io: "incident_io";
            jira: "jira";
            linear: "linear";
            pagerduty: "pagerduty";
            replicas: "replicas";
            rootly: "rootly";
            slack: "slack";
            teams: "teams";
            tembo: "tembo";
            warp: "warp";
            webhook: "webhook";
        }>;
        displayName: z.ZodNullable<z.ZodString>;
        distinctName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<{
            connected: "connected";
            error: "error";
            pending: "pending";
            revoked: "revoked";
        }>;
        isActive: z.ZodBoolean;
        needsAttention: z.ZodBoolean;
        metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        healthStatus: z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>;
        healthMessage: z.ZodNullable<z.ZodString>;
        healthCheckedAt: z.ZodNullable<z.ZodString>;
        healthConsecutiveFailures: z.ZodNumber;
        connectedBy: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const ExternalIdentityJitOrganizationPolicySchema: z.ZodObject<{
    organizationEnabled: z.ZodBoolean;
    effectiveEnabled: z.ZodBoolean;
}, z.core.$strip>;
export declare const getOrganizationExternalIdentityJitPolicy: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    organizationEnabled: z.ZodBoolean;
    effectiveEnabled: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const updateOrganizationExternalIdentityJitPolicy: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    enabled: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    organizationEnabled: z.ZodBoolean;
    effectiveEnabled: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const getConnectionExternalIdentityJitPolicy: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    organizationEnabled: z.ZodBoolean;
    connectionEnabled: z.ZodBoolean;
    effectiveEnabled: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const updateConnectionExternalIdentityJitPolicy: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    enabled: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    organizationEnabled: z.ZodBoolean;
    connectionEnabled: z.ZodBoolean;
    effectiveEnabled: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const MicrosoftTeamsAdminConsentSchema: z.ZodObject<{
    status: z.ZodEnum<{
        declined: "declined";
        granted: "granted";
        pending: "pending";
    }>;
    grantedAt: z.ZodNullable<z.ZodString>;
    consentUrl: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const getMicrosoftTeamsAdminConsent: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodEnum<{
        declined: "declined";
        granted: "granted";
        pending: "pending";
    }>;
    grantedAt: z.ZodNullable<z.ZodString>;
    consentUrl: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const SlackConfigurationSchema: z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
    acknowledgementMessage: z.ZodBoolean;
    mentionRules: z.ZodArray<z.ZodObject<{
        severity: z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>;
        targets: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"@here">, z.ZodLiteral<"@channel">, z.ZodString]>>;
    }, z.core.$strict>>;
}, z.core.$strip>;
export type SlackConfiguration = z.infer<typeof SlackConfigurationSchema>;
export declare const GetSlackConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export type GetSlackConfigurationInput = z.infer<typeof GetSlackConfigurationInputSchema>;
export type GetSlackConfigurationOutput = z.infer<typeof SlackConfigurationSchema>;
export declare const getSlackConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
    acknowledgementMessage: z.ZodBoolean;
    mentionRules: z.ZodArray<z.ZodObject<{
        severity: z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>;
        targets: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"@here">, z.ZodLiteral<"@channel">, z.ZodString]>>;
    }, z.core.$strict>>;
}, z.core.$strip>, "api">;
export declare const UpdateSlackConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    defaultProjectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    automaticResponses: z.ZodOptional<z.ZodBoolean>;
    acknowledgementMessage: z.ZodOptional<z.ZodBoolean>;
    mentionRules: z.ZodOptional<z.ZodArray<z.ZodObject<{
        severity: z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>;
        targets: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"@here">, z.ZodLiteral<"@channel">, z.ZodString]>>;
    }, z.core.$strict>>>;
}, z.core.$strip>;
export type UpdateSlackConfigurationInput = z.infer<typeof UpdateSlackConfigurationInputSchema>;
export type UpdateSlackConfigurationOutput = z.infer<typeof SlackConfigurationSchema>;
export declare const updateSlackConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    defaultProjectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    automaticResponses: z.ZodOptional<z.ZodBoolean>;
    acknowledgementMessage: z.ZodOptional<z.ZodBoolean>;
    mentionRules: z.ZodOptional<z.ZodArray<z.ZodObject<{
        severity: z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>;
        targets: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"@here">, z.ZodLiteral<"@channel">, z.ZodString]>>;
    }, z.core.$strict>>>;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
    acknowledgementMessage: z.ZodBoolean;
    mentionRules: z.ZodArray<z.ZodObject<{
        severity: z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>;
        targets: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"@here">, z.ZodLiteral<"@channel">, z.ZodString]>>;
    }, z.core.$strict>>;
}, z.core.$strip>, "api">;
export declare const CreateSlackChannelInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
}, z.core.$strip>;
export type CreateSlackChannelInput = z.infer<typeof CreateSlackChannelInputSchema>;
export declare const CreateSlackChannelOutputSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    isPrivate: z.ZodBoolean;
    isMember: z.ZodBoolean;
}, z.core.$strip>;
export type CreateSlackChannelOutput = z.infer<typeof CreateSlackChannelOutputSchema>;
export declare const createSlackChannel: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    isPrivate: z.ZodBoolean;
    isMember: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const LinearSeverityActionSchema: z.ZodEnum<{
    create: "create";
    skip: "skip";
}>;
export declare const LinearSeverityRulesSchema: z.ZodObject<{
    low: z.ZodEnum<{
        create: "create";
        skip: "skip";
    }>;
    medium: z.ZodEnum<{
        create: "create";
        skip: "skip";
    }>;
    high: z.ZodEnum<{
        create: "create";
        skip: "skip";
    }>;
    critical: z.ZodEnum<{
        create: "create";
        skip: "skip";
    }>;
}, z.core.$strip>;
export type LinearSeverityRules = z.infer<typeof LinearSeverityRulesSchema>;
export declare const LinearAutomationConfigurationSchema: z.ZodObject<{
    connectionId: z.ZodString;
    enabled: z.ZodBoolean;
    teamId: z.ZodNullable<z.ZodString>;
    projectId: z.ZodNullable<z.ZodString>;
    severityRules: z.ZodObject<{
        low: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        medium: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        high: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        critical: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type LinearAutomationConfiguration = z.infer<typeof LinearAutomationConfigurationSchema>;
export declare const GetLinearAutomationConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export type GetLinearAutomationConfigurationInput = z.infer<typeof GetLinearAutomationConfigurationInputSchema>;
export type GetLinearAutomationConfigurationOutput = LinearAutomationConfiguration;
export declare const getLinearAutomationConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    enabled: z.ZodBoolean;
    teamId: z.ZodNullable<z.ZodString>;
    projectId: z.ZodNullable<z.ZodString>;
    severityRules: z.ZodObject<{
        low: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        medium: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        high: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        critical: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
/**
 * A change to the automation, merged into what is saved: each setting the
 * request names replaces the saved one, and a request naming every setting
 * replaces the whole automation. A request naming none is refused.
 */
export declare const UpdateLinearAutomationConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    enabled: z.ZodOptional<z.ZodBoolean>;
    teamId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    projectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    severityRules: z.ZodOptional<z.ZodObject<{
        low: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        medium: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        high: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        critical: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type UpdateLinearAutomationConfigurationInput = z.infer<typeof UpdateLinearAutomationConfigurationInputSchema>;
export type UpdateLinearAutomationConfigurationOutput = LinearAutomationConfiguration;
export declare const updateLinearAutomationConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    enabled: z.ZodOptional<z.ZodBoolean>;
    teamId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    projectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    severityRules: z.ZodOptional<z.ZodObject<{
        low: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        medium: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        high: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        critical: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    enabled: z.ZodBoolean;
    teamId: z.ZodNullable<z.ZodString>;
    projectId: z.ZodNullable<z.ZodString>;
    severityRules: z.ZodObject<{
        low: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        medium: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        high: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
        critical: z.ZodEnum<{
            create: "create";
            skip: "skip";
        }>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const SlackChannelProjectMappingSchema: z.ZodObject<{
    connectionId: z.ZodString;
    slackChannelId: z.ZodString;
    slackChannelName: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>;
export type SlackChannelProjectMapping = z.infer<typeof SlackChannelProjectMappingSchema>;
export declare const ListSlackChannelProjectMappingsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export declare const ListSlackChannelProjectMappingsOutputSchema: z.ZodObject<{
    mappings: z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        slackChannelId: z.ZodString;
        slackChannelName: z.ZodString;
        projectId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListSlackChannelProjectMappingsInput = z.infer<typeof ListSlackChannelProjectMappingsInputSchema>;
export type ListSlackChannelProjectMappingsOutput = z.infer<typeof ListSlackChannelProjectMappingsOutputSchema>;
export declare const listSlackChannelProjectMappings: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    mappings: z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        slackChannelId: z.ZodString;
        slackChannelName: z.ZodString;
        projectId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const SetSlackChannelProjectMappingInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    slackChannelId: z.ZodString;
    slackChannelName: z.ZodOptional<z.ZodString>;
    projectId: z.ZodString;
}, z.core.$strip>;
export type SetSlackChannelProjectMappingInput = z.infer<typeof SetSlackChannelProjectMappingInputSchema>;
export type SetSlackChannelProjectMappingOutput = z.infer<typeof SlackChannelProjectMappingSchema>;
export declare const setSlackChannelProjectMapping: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    slackChannelId: z.ZodString;
    slackChannelName: z.ZodOptional<z.ZodString>;
    projectId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    slackChannelId: z.ZodString;
    slackChannelName: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>, "api">;
export declare const DeleteSlackChannelProjectMappingInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    slackChannelId: z.ZodString;
}, z.core.$strip>;
export declare const DeleteSlackChannelProjectMappingOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>;
export type DeleteSlackChannelProjectMappingInput = z.infer<typeof DeleteSlackChannelProjectMappingInputSchema>;
export type DeleteSlackChannelProjectMappingOutput = z.infer<typeof DeleteSlackChannelProjectMappingOutputSchema>;
export declare const deleteSlackChannelProjectMapping: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    slackChannelId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const MicrosoftTeamsConfigurationSchema: z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
}, z.core.$strip>;
export type MicrosoftTeamsConfiguration = z.infer<typeof MicrosoftTeamsConfigurationSchema>;
export declare const GetMicrosoftTeamsConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export type GetMicrosoftTeamsConfigurationInput = z.infer<typeof GetMicrosoftTeamsConfigurationInputSchema>;
export type GetMicrosoftTeamsConfigurationOutput = MicrosoftTeamsConfiguration;
export declare const getMicrosoftTeamsConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const UpdateMicrosoftTeamsConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    defaultProjectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    automaticResponses: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type UpdateMicrosoftTeamsConfigurationInput = z.infer<typeof UpdateMicrosoftTeamsConfigurationInputSchema>;
export type UpdateMicrosoftTeamsConfigurationOutput = MicrosoftTeamsConfiguration;
export declare const updateMicrosoftTeamsConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    defaultProjectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    automaticResponses: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const MicrosoftTeamsChannelProjectMappingSchema: z.ZodObject<{
    connectionId: z.ZodString;
    microsoftTeamsChannelId: z.ZodString;
    microsoftTeamsChannelName: z.ZodString;
    microsoftTeamsTeamId: z.ZodNullable<z.ZodString>;
    projectId: z.ZodString;
}, z.core.$strip>;
export type MicrosoftTeamsChannelProjectMapping = z.infer<typeof MicrosoftTeamsChannelProjectMappingSchema>;
export declare const ListMicrosoftTeamsChannelProjectMappingsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export declare const ListMicrosoftTeamsChannelProjectMappingsOutputSchema: z.ZodObject<{
    mappings: z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        microsoftTeamsChannelId: z.ZodString;
        microsoftTeamsChannelName: z.ZodString;
        microsoftTeamsTeamId: z.ZodNullable<z.ZodString>;
        projectId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListMicrosoftTeamsChannelProjectMappingsInput = z.infer<typeof ListMicrosoftTeamsChannelProjectMappingsInputSchema>;
export type ListMicrosoftTeamsChannelProjectMappingsOutput = z.infer<typeof ListMicrosoftTeamsChannelProjectMappingsOutputSchema>;
export declare const listMicrosoftTeamsChannelProjectMappings: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    mappings: z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        microsoftTeamsChannelId: z.ZodString;
        microsoftTeamsChannelName: z.ZodString;
        microsoftTeamsTeamId: z.ZodNullable<z.ZodString>;
        projectId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const SetMicrosoftTeamsChannelProjectMappingInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    microsoftTeamsChannelId: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>;
export type SetMicrosoftTeamsChannelProjectMappingInput = z.infer<typeof SetMicrosoftTeamsChannelProjectMappingInputSchema>;
export type SetMicrosoftTeamsChannelProjectMappingOutput = MicrosoftTeamsChannelProjectMapping;
export declare const setMicrosoftTeamsChannelProjectMapping: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    microsoftTeamsChannelId: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    microsoftTeamsChannelId: z.ZodString;
    microsoftTeamsChannelName: z.ZodString;
    microsoftTeamsTeamId: z.ZodNullable<z.ZodString>;
    projectId: z.ZodString;
}, z.core.$strip>, "api">;
export declare const DeleteMicrosoftTeamsChannelProjectMappingInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    microsoftTeamsChannelId: z.ZodString;
}, z.core.$strip>;
export declare const DeleteMicrosoftTeamsChannelProjectMappingOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>;
export type DeleteMicrosoftTeamsChannelProjectMappingInput = z.infer<typeof DeleteMicrosoftTeamsChannelProjectMappingInputSchema>;
export type DeleteMicrosoftTeamsChannelProjectMappingOutput = z.infer<typeof DeleteMicrosoftTeamsChannelProjectMappingOutputSchema>;
export declare const deleteMicrosoftTeamsChannelProjectMapping: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    microsoftTeamsChannelId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const DiscordChannelSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    parentId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type DiscordChannel = z.infer<typeof DiscordChannelSchema>;
export declare const DiscordConfigurationSchema: z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
}, z.core.$strip>;
export type DiscordConfiguration = z.infer<typeof DiscordConfigurationSchema>;
export declare const GetDiscordConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export type GetDiscordConfigurationInput = z.infer<typeof GetDiscordConfigurationInputSchema>;
export type GetDiscordConfigurationOutput = DiscordConfiguration;
export declare const getDiscordConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const UpdateDiscordConfigurationInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    defaultProjectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    automaticResponses: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type UpdateDiscordConfigurationInput = z.infer<typeof UpdateDiscordConfigurationInputSchema>;
export type UpdateDiscordConfigurationOutput = DiscordConfiguration;
export declare const updateDiscordConfiguration: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    defaultProjectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    automaticResponses: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    defaultProjectId: z.ZodNullable<z.ZodString>;
    automaticResponses: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const ListDiscordChannelsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export declare const ListDiscordChannelsOutputSchema: z.ZodObject<{
    channels: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        parentId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListDiscordChannelsInput = z.infer<typeof ListDiscordChannelsInputSchema>;
export type ListDiscordChannelsOutput = z.infer<typeof ListDiscordChannelsOutputSchema>;
export declare const listDiscordChannels: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    channels: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        parentId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const DiscordChannelProjectMappingSchema: z.ZodObject<{
    connectionId: z.ZodString;
    discordGuildId: z.ZodString;
    discordChannelId: z.ZodString;
    discordChannelName: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>;
export type DiscordChannelProjectMapping = z.infer<typeof DiscordChannelProjectMappingSchema>;
export declare const ListDiscordChannelProjectMappingsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>;
export declare const ListDiscordChannelProjectMappingsOutputSchema: z.ZodObject<{
    mappings: z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        discordGuildId: z.ZodString;
        discordChannelId: z.ZodString;
        discordChannelName: z.ZodString;
        projectId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListDiscordChannelProjectMappingsInput = z.infer<typeof ListDiscordChannelProjectMappingsInputSchema>;
export type ListDiscordChannelProjectMappingsOutput = z.infer<typeof ListDiscordChannelProjectMappingsOutputSchema>;
export declare const listDiscordChannelProjectMappings: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    mappings: z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        discordGuildId: z.ZodString;
        discordChannelId: z.ZodString;
        discordChannelName: z.ZodString;
        projectId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const UpsertDiscordChannelProjectMappingInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    discordChannelId: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>;
export type UpsertDiscordChannelProjectMappingInput = z.infer<typeof UpsertDiscordChannelProjectMappingInputSchema>;
export type UpsertDiscordChannelProjectMappingOutput = DiscordChannelProjectMapping;
export declare const upsertDiscordChannelProjectMapping: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    discordChannelId: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    connectionId: z.ZodString;
    discordGuildId: z.ZodString;
    discordChannelId: z.ZodString;
    discordChannelName: z.ZodString;
    projectId: z.ZodString;
}, z.core.$strip>, "api">;
export declare const DeleteDiscordChannelProjectMappingInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    discordChannelId: z.ZodString;
}, z.core.$strip>;
export declare const DeleteDiscordChannelProjectMappingOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>;
export type DeleteDiscordChannelProjectMappingInput = z.infer<typeof DeleteDiscordChannelProjectMappingInputSchema>;
export type DeleteDiscordChannelProjectMappingOutput = z.infer<typeof DeleteDiscordChannelProjectMappingOutputSchema>;
export declare const deleteDiscordChannelProjectMapping: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    discordChannelId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const GetActiveCLIAttemptInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
}, z.core.$strip>;
export declare const GetActiveCLIAttemptOutputSchema: z.ZodNullable<z.ZodObject<{
    attemptId: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>>;
export type GetActiveCLIAttemptInput = z.infer<typeof GetActiveCLIAttemptInputSchema>;
export type GetActiveCLIAttemptOutput = z.infer<typeof GetActiveCLIAttemptOutputSchema>;
export declare const getActiveCLIAttempt: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    provider: z.ZodEnum<{
        better_stack: "better_stack";
        bitbucket: "bitbucket";
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        discord: "discord";
        discord_bot: "discord_bot";
        gitcafe: "gitcafe";
        github: "github";
        hoplite: "hoplite";
        incident_io: "incident_io";
        jira: "jira";
        linear: "linear";
        pagerduty: "pagerduty";
        replicas: "replicas";
        rootly: "rootly";
        slack: "slack";
        teams: "teams";
        tembo: "tembo";
        warp: "warp";
        webhook: "webhook";
    }>;
}, z.core.$strip>, z.ZodNullable<z.ZodObject<{
    attemptId: z.ZodString;
    expiresAt: z.ZodString;
}, z.core.$strip>>, "api">;
