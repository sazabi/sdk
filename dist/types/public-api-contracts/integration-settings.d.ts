import { z } from "zod";
export declare const getIntegrationSettings: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    connectionId: z.ZodString;
    provider: z.ZodString;
    settings: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>, "api">;
export declare const getIntegrationSettingsOptions: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    choices: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
    projectPageToken: z.ZodOptional<z.ZodString>;
    issueTypesForProject: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    connectionId: z.ZodString;
    provider: z.ZodString;
    schema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const updateIntegrationSettings: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    settings: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strict>, z.ZodObject<{
    connectionId: z.ZodString;
    provider: z.ZodString;
    settings: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    schema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>, "api">;
export declare const listIntegrationServices: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    query: z.ZodOptional<z.ZodString>;
    provisioned: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strict>, z.ZodObject<{
    more: z.ZodBoolean;
    services: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        provisioned: z.ZodBoolean;
        isDefault: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const addIntegrationService: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    serviceId: z.ZodString;
    serviceName: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    provisioned: z.ZodBoolean;
    already: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const setDefaultIntegrationService: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    serviceId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    default: z.ZodString;
}, z.core.$strip>, "api">;
export declare const rotateIntegrationServiceKey: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    serviceId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    rotated: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
export declare const removeIntegrationService: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
    serviceId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    deprovisioned: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
export declare const testIntegrationConnection: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    connectionId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    valid: z.ZodBoolean;
    orgName: z.ZodNullable<z.ZodString>;
    message: z.ZodOptional<z.ZodString>;
    health: z.ZodOptional<z.ZodObject<{
        connectionStatus: z.ZodNonOptional<z.ZodOptional<z.ZodObject<{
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
        recovery: z.ZodNonOptional<z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>>;
        needsAttention: z.ZodNonOptional<z.ZodBoolean>;
        healthStatus: z.ZodNonOptional<z.ZodEnum<{
            healthy: "healthy";
            unhealthy: "unhealthy";
            unknown: "unknown";
        }>>;
        healthMessage: z.ZodNonOptional<z.ZodNullable<z.ZodString>>;
        healthCheckedAt: z.ZodNonOptional<z.ZodNullable<z.ZodString>>;
        healthConsecutiveFailures: z.ZodNonOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
