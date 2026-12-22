import { z } from "zod";
/**
 * Log stream operations — the first-class `/log-streams` surface of the
 * log-source taxonomy (log source provider → log source → log stream).
 *
 * Log streams are addressed directly by ID; only `list` (an optional parent
 * filter) and `create` (the creation root) take a `logSourceId`. The former nesting under
 * `/log-sources/streams/...` was removed in the log-streams surface rename —
 * no aliases.
 */
export declare const ListLogStreamsInputSchema: z.ZodObject<{
    logSourceId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
    enabled: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
    componentId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ListLogStreamsOutputSchema: z.ZodObject<{
    streams: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListLogStreamsInput = z.infer<typeof ListLogStreamsInputSchema>;
export type ListLogStreamsOutput = z.infer<typeof ListLogStreamsOutputSchema>;
export declare const listLogStreams: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    logSourceId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
    enabled: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
    componentId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    streams: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const GetLogStreamOptionsInputSchema: z.ZodObject<{
    logSourceId: z.ZodString;
    search: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const GetLogStreamOptionsOutputSchema: z.ZodObject<{
    schema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    singleStreamExists: z.ZodBoolean;
    example: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type GetLogStreamOptionsInput = z.infer<typeof GetLogStreamOptionsInputSchema>;
export type GetLogStreamOptionsOutput = z.infer<typeof GetLogStreamOptionsOutputSchema>;
export declare const getLogStreamOptions: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    logSourceId: z.ZodString;
    search: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>, z.ZodObject<{
    schema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    singleStreamExists: z.ZodBoolean;
    example: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const CreateLogStreamInputSchema: z.ZodObject<{
    logSourceId: z.ZodString;
    config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    signatureVerification: z.ZodOptional<z.ZodObject<{
        scheme: z.ZodString;
        custom: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            signatureHeader: z.ZodString;
            algorithm: z.ZodEnum<{
                sha1: "sha1";
                sha256: "sha256";
                sha512: "sha512";
            }>;
            encoding: z.ZodEnum<{
                base64: "base64";
                hex: "hex";
            }>;
            prefix: z.ZodOptional<z.ZodString>;
            timestamp: z.ZodOptional<z.ZodObject<{
                header: z.ZodString;
                unit: z.ZodEnum<{
                    ms: "ms";
                    s: "s";
                }>;
                toleranceSeconds: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
        secret: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
            generate: z.ZodLiteral<true>;
        }, z.core.$strict>, z.ZodObject<{
            value: z.ZodString;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export declare const CreateLogStreamOutputSchema: z.ZodObject<{
    streamId: z.ZodString;
    publicKey: z.ZodOptional<z.ZodString>;
    endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<{
            endpoint: "endpoint";
            listener: "listener";
            logs: "logs";
            metrics: "metrics";
            traces: "traces";
        }>;
        kind: z.ZodEnum<{
            hostPort: "hostPort";
            url: "url";
        }>;
        label: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
        host: z.ZodOptional<z.ZodString>;
        port: z.ZodOptional<z.ZodNumber>;
        description: z.ZodOptional<z.ZodString>;
        extraCredential: z.ZodOptional<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    generatedSecret: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreateLogStreamInput = z.infer<typeof CreateLogStreamInputSchema>;
export type CreateLogStreamOutput = z.infer<typeof CreateLogStreamOutputSchema>;
export declare const createLogStream: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    logSourceId: z.ZodString;
    config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    signatureVerification: z.ZodOptional<z.ZodObject<{
        scheme: z.ZodString;
        custom: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            signatureHeader: z.ZodString;
            algorithm: z.ZodEnum<{
                sha1: "sha1";
                sha256: "sha256";
                sha512: "sha512";
            }>;
            encoding: z.ZodEnum<{
                base64: "base64";
                hex: "hex";
            }>;
            prefix: z.ZodOptional<z.ZodString>;
            timestamp: z.ZodOptional<z.ZodObject<{
                header: z.ZodString;
                unit: z.ZodEnum<{
                    ms: "ms";
                    s: "s";
                }>;
                toleranceSeconds: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
        secret: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
            generate: z.ZodLiteral<true>;
        }, z.core.$strict>, z.ZodObject<{
            value: z.ZodString;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    streamId: z.ZodString;
    publicKey: z.ZodOptional<z.ZodString>;
    endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<{
            endpoint: "endpoint";
            listener: "listener";
            logs: "logs";
            metrics: "metrics";
            traces: "traces";
        }>;
        kind: z.ZodEnum<{
            hostPort: "hostPort";
            url: "url";
        }>;
        label: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
        host: z.ZodOptional<z.ZodString>;
        port: z.ZodOptional<z.ZodNumber>;
        description: z.ZodOptional<z.ZodString>;
        extraCredential: z.ZodOptional<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    generatedSecret: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const CreateLogStreamsRequestItemSchema: z.ZodObject<{
    config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strict>;
export declare const CreateLogStreamsInputSchema: z.ZodObject<{
    logSourceId: z.ZodString;
    streams: z.ZodArray<z.ZodObject<{
        config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export declare const CreateLogStreamsAcceptedItemSchema: z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>;
export declare const CreateLogStreamsOutputSchema: z.ZodObject<{
    accepted: z.ZodArray<z.ZodObject<{
        streamId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CreateLogStreamsInput = z.infer<typeof CreateLogStreamsInputSchema>;
export type CreateLogStreamsOutput = z.infer<typeof CreateLogStreamsOutputSchema>;
export declare const createLogStreams: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    logSourceId: z.ZodString;
    streams: z.ZodArray<z.ZodObject<{
        config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    accepted: z.ZodArray<z.ZodObject<{
        streamId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const GetLogStreamVolumeStatsInputSchema: z.ZodObject<{
    logSourceId: z.ZodString;
    startDate: z.ZodString;
    endDate: z.ZodString;
}, z.core.$strip>;
export declare const LogStreamVolumeStatsSchema: z.ZodObject<{
    streamId: z.ZodString;
    totalBytes: z.ZodNumber;
    logCount: z.ZodNumber;
    bytesPerHour: z.ZodNumber;
    lastIngestedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const GetLogStreamVolumeStatsOutputSchema: z.ZodObject<{
    stats: z.ZodArray<z.ZodObject<{
        streamId: z.ZodString;
        totalBytes: z.ZodNumber;
        logCount: z.ZodNumber;
        bytesPerHour: z.ZodNumber;
        lastIngestedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GetLogStreamVolumeStatsInput = z.infer<typeof GetLogStreamVolumeStatsInputSchema>;
export type GetLogStreamVolumeStatsOutput = z.infer<typeof GetLogStreamVolumeStatsOutputSchema>;
export declare const getLogStreamVolumeStats: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    logSourceId: z.ZodString;
    startDate: z.ZodString;
    endDate: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    stats: z.ZodArray<z.ZodObject<{
        streamId: z.ZodString;
        totalBytes: z.ZodNumber;
        logCount: z.ZodNumber;
        bytesPerHour: z.ZodNumber;
        lastIngestedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const GetLogStreamInputSchema: z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>;
export declare const GetLogStreamOutputSchema: z.ZodObject<{
    stream: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetLogStreamInput = z.infer<typeof GetLogStreamInputSchema>;
export type GetLogStreamOutput = z.infer<typeof GetLogStreamOutputSchema>;
export declare const getLogStream: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    stream: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const UpdateLogStreamInputSchema: z.ZodObject<{
    streamId: z.ZodString;
    enabled: z.ZodOptional<z.ZodBoolean>;
    signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        scheme: z.ZodString;
        custom: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            signatureHeader: z.ZodString;
            algorithm: z.ZodEnum<{
                sha1: "sha1";
                sha256: "sha256";
                sha512: "sha512";
            }>;
            encoding: z.ZodEnum<{
                base64: "base64";
                hex: "hex";
            }>;
            prefix: z.ZodOptional<z.ZodString>;
            timestamp: z.ZodOptional<z.ZodObject<{
                header: z.ZodString;
                unit: z.ZodEnum<{
                    ms: "ms";
                    s: "s";
                }>;
                toleranceSeconds: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
        secret: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
            generate: z.ZodLiteral<true>;
        }, z.core.$strict>, z.ZodObject<{
            value: z.ZodString;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export declare const UpdateLogStreamOutputSchema: z.ZodObject<{
    stream: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    generatedSecret: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateLogStreamInput = z.infer<typeof UpdateLogStreamInputSchema>;
export type UpdateLogStreamOutput = z.infer<typeof UpdateLogStreamOutputSchema>;
export declare const updateLogStream: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
    enabled: z.ZodOptional<z.ZodBoolean>;
    signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        scheme: z.ZodString;
        custom: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            signatureHeader: z.ZodString;
            algorithm: z.ZodEnum<{
                sha1: "sha1";
                sha256: "sha256";
                sha512: "sha512";
            }>;
            encoding: z.ZodEnum<{
                base64: "base64";
                hex: "hex";
            }>;
            prefix: z.ZodOptional<z.ZodString>;
            timestamp: z.ZodOptional<z.ZodObject<{
                header: z.ZodString;
                unit: z.ZodEnum<{
                    ms: "ms";
                    s: "s";
                }>;
                toleranceSeconds: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
        secret: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
            generate: z.ZodLiteral<true>;
        }, z.core.$strict>, z.ZodObject<{
            value: z.ZodString;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>>;
}, z.core.$strict>, z.ZodObject<{
    stream: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    generatedSecret: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const DeleteLogStreamInputSchema: z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>;
export declare const DeleteLogStreamOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>;
export type DeleteLogStreamInput = z.infer<typeof DeleteLogStreamInputSchema>;
export type DeleteLogStreamOutput = z.infer<typeof DeleteLogStreamOutputSchema>;
export declare const deleteLogStream: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const RetryLogStreamInputSchema: z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>;
export declare const RetryLogStreamOutputSchema: z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>;
export type RetryLogStreamInput = z.infer<typeof RetryLogStreamInputSchema>;
export type RetryLogStreamOutput = z.infer<typeof RetryLogStreamOutputSchema>;
export declare const retryLogStream: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
export declare const ReassignLogStreamInputSchema: z.ZodObject<{
    streamId: z.ZodString;
    targetLogSourceId: z.ZodString;
}, z.core.$strict>;
export declare const ReassignLogStreamOutputSchema: z.ZodObject<{
    stream: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type ReassignLogStreamInput = z.infer<typeof ReassignLogStreamInputSchema>;
export type ReassignLogStreamOutput = z.infer<typeof ReassignLogStreamOutputSchema>;
export declare const reassignLogStream: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
    targetLogSourceId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    stream: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
        logSourceId: z.ZodString;
        displayName: z.ZodNullable<z.ZodString>;
        config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        status: z.ZodEnum<{
            active: "active";
            error: "error";
            pending: "pending";
            provisioning: "provisioning";
        }>;
        errorMessage: z.ZodNullable<z.ZodString>;
        enabled: z.ZodBoolean;
        createdAt: z.ZodString;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const RotateLogStreamSignatureSecretInputSchema: z.ZodObject<{
    streamId: z.ZodString;
    secret: z.ZodUnion<readonly [z.ZodObject<{
        generate: z.ZodLiteral<true>;
    }, z.core.$strict>, z.ZodObject<{
        value: z.ZodString;
    }, z.core.$strict>]>;
    gracePeriodSeconds: z.ZodDefault<z.ZodNumber>;
}, z.core.$strict>;
export declare const RotateLogStreamSignatureSecretOutputSchema: z.ZodObject<{
    signatureVerification: z.ZodNullable<z.ZodObject<{
        scheme: z.ZodString;
        mode: z.ZodEnum<{
            enforce: "enforce";
            shadow: "shadow";
        }>;
        secrets: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            last4: z.ZodString;
            createdAt: z.ZodString;
            retiresAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        needsSecret: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    generatedSecret: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type RotateLogStreamSignatureSecretInput = z.input<typeof RotateLogStreamSignatureSecretInputSchema>;
export type RotateLogStreamSignatureSecretOutput = z.infer<typeof RotateLogStreamSignatureSecretOutputSchema>;
export declare const rotateLogStreamSignatureSecret: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
    secret: z.ZodUnion<readonly [z.ZodObject<{
        generate: z.ZodLiteral<true>;
    }, z.core.$strict>, z.ZodObject<{
        value: z.ZodString;
    }, z.core.$strict>]>;
    gracePeriodSeconds: z.ZodDefault<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    signatureVerification: z.ZodNullable<z.ZodObject<{
        scheme: z.ZodString;
        mode: z.ZodEnum<{
            enforce: "enforce";
            shadow: "shadow";
        }>;
        secrets: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            last4: z.ZodString;
            createdAt: z.ZodString;
            retiresAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        needsSecret: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    generatedSecret: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const RemoveLogStreamSignatureSecretInputSchema: z.ZodObject<{
    streamId: z.ZodString;
    secretId: z.ZodString;
}, z.core.$strict>;
export declare const RemoveLogStreamSignatureSecretOutputSchema: z.ZodObject<{
    signatureVerification: z.ZodNullable<z.ZodObject<{
        scheme: z.ZodString;
        mode: z.ZodEnum<{
            enforce: "enforce";
            shadow: "shadow";
        }>;
        secrets: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            last4: z.ZodString;
            createdAt: z.ZodString;
            retiresAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        needsSecret: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type RemoveLogStreamSignatureSecretInput = z.infer<typeof RemoveLogStreamSignatureSecretInputSchema>;
export type RemoveLogStreamSignatureSecretOutput = z.infer<typeof RemoveLogStreamSignatureSecretOutputSchema>;
export declare const removeLogStreamSignatureSecret: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
    secretId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    signatureVerification: z.ZodNullable<z.ZodObject<{
        scheme: z.ZodString;
        mode: z.ZodEnum<{
            enforce: "enforce";
            shadow: "shadow";
        }>;
        secrets: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            last4: z.ZodString;
            createdAt: z.ZodString;
            retiresAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        needsSecret: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const GetLogIngestionTimeseriesInputSchema: z.ZodObject<{
    instanceId: z.ZodUUID;
    window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>;
}, z.core.$strip>;
export declare const GetLogIngestionTimeseriesOutputSchema: z.ZodObject<{
    timeseries: z.ZodArray<z.ZodObject<{
        time_bucket: z.ZodString;
        count: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const getLogIngestionTimeseries: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    instanceId: z.ZodUUID;
    window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>;
}, z.core.$strip>, z.ZodObject<{
    timeseries: z.ZodArray<z.ZodObject<{
        time_bucket: z.ZodString;
        count: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const GetLogStreamSignatureOutcomesInputSchema: z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>;
export declare const GetLogStreamSignatureOutcomesOutputSchema: z.ZodObject<{
    verified: z.ZodNumber;
    rejectedByReason: z.ZodRecord<z.ZodString, z.ZodNumber>;
}, z.core.$strip>;
export declare const getLogStreamSignatureOutcomes: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    streamId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    verified: z.ZodNumber;
    rejectedByReason: z.ZodRecord<z.ZodString, z.ZodNumber>;
}, z.core.$strip>, "api">;
export declare const RefreshLogStreamsInputSchema: z.ZodObject<{
    logSourceId: z.ZodUUID;
    streamIds: z.ZodArray<z.ZodUUID>;
}, z.core.$strict>;
export declare const RefreshLogStreamsOutputSchema: z.ZodObject<{
    results: z.ZodArray<z.ZodObject<{
        streamId: z.ZodUUID;
        outcome: z.ZodEnum<{
            applied: "applied";
            not_found: "not_found";
            refused: "refused";
            unchanged: "unchanged";
        }>;
        reason: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const refreshLogStreams: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    logSourceId: z.ZodUUID;
    streamIds: z.ZodArray<z.ZodUUID>;
}, z.core.$strict>, z.ZodObject<{
    results: z.ZodArray<z.ZodObject<{
        streamId: z.ZodUUID;
        outcome: z.ZodEnum<{
            applied: "applied";
            not_found: "not_found";
            refused: "refused";
            unchanged: "unchanged";
        }>;
        reason: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const logStreamsContract: {
    readonly ingestionTimeseries: {
        readonly get: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            instanceId: z.ZodUUID;
            window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"absolute">;
                from: z.ZodISODateTime;
                to: z.ZodISODateTime;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"relative">;
                lookbackSeconds: z.ZodNumber;
            }, z.core.$strict>], "kind">>;
        }, z.core.$strip>, z.ZodObject<{
            timeseries: z.ZodArray<z.ZodObject<{
                time_bucket: z.ZodString;
                count: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    };
    readonly signatureOutcomes: {
        readonly get: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            streamId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            verified: z.ZodNumber;
            rejectedByReason: z.ZodRecord<z.ZodString, z.ZodNumber>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    };
    readonly refresh: {
        readonly update: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            logSourceId: z.ZodUUID;
            streamIds: z.ZodArray<z.ZodUUID>;
        }, z.core.$strict>, z.ZodObject<{
            results: z.ZodArray<z.ZodObject<{
                streamId: z.ZodUUID;
                outcome: z.ZodEnum<{
                    applied: "applied";
                    not_found: "not_found";
                    refused: "refused";
                    unchanged: "unchanged";
                }>;
                reason: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    };
    readonly list: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        logSourceId: z.ZodOptional<z.ZodString>;
        projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
        enabled: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
        componentId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        streams: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodOptional<z.ZodString>;
            logSourceId: z.ZodString;
            displayName: z.ZodNullable<z.ZodString>;
            config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            status: z.ZodEnum<{
                active: "active";
                error: "error";
                pending: "pending";
                provisioning: "provisioning";
            }>;
            errorMessage: z.ZodNullable<z.ZodString>;
            enabled: z.ZodBoolean;
            createdAt: z.ZodString;
            endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodEnum<{
                    endpoint: "endpoint";
                    listener: "listener";
                    logs: "logs";
                    metrics: "metrics";
                    traces: "traces";
                }>;
                kind: z.ZodEnum<{
                    hostPort: "hostPort";
                    url: "url";
                }>;
                label: z.ZodOptional<z.ZodString>;
                url: z.ZodOptional<z.ZodString>;
                host: z.ZodOptional<z.ZodString>;
                port: z.ZodOptional<z.ZodNumber>;
                description: z.ZodOptional<z.ZodString>;
                extraCredential: z.ZodOptional<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                scheme: z.ZodString;
                mode: z.ZodEnum<{
                    enforce: "enforce";
                    shadow: "shadow";
                }>;
                secrets: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    last4: z.ZodString;
                    createdAt: z.ZodString;
                    retiresAt: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                needsSecret: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly options: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        logSourceId: z.ZodString;
        search: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
        limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    }, z.core.$strip>, z.ZodObject<{
        schema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        singleStreamExists: z.ZodBoolean;
        example: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        nextCursor: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly create: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        logSourceId: z.ZodString;
        config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        signatureVerification: z.ZodOptional<z.ZodObject<{
            scheme: z.ZodString;
            custom: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                signatureHeader: z.ZodString;
                algorithm: z.ZodEnum<{
                    sha1: "sha1";
                    sha256: "sha256";
                    sha512: "sha512";
                }>;
                encoding: z.ZodEnum<{
                    base64: "base64";
                    hex: "hex";
                }>;
                prefix: z.ZodOptional<z.ZodString>;
                timestamp: z.ZodOptional<z.ZodObject<{
                    header: z.ZodString;
                    unit: z.ZodEnum<{
                        ms: "ms";
                        s: "s";
                    }>;
                    toleranceSeconds: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>>>;
            secret: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
                generate: z.ZodLiteral<true>;
            }, z.core.$strict>, z.ZodObject<{
                value: z.ZodString;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        streamId: z.ZodString;
        publicKey: z.ZodOptional<z.ZodString>;
        endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                endpoint: "endpoint";
                listener: "listener";
                logs: "logs";
                metrics: "metrics";
                traces: "traces";
            }>;
            kind: z.ZodEnum<{
                hostPort: "hostPort";
                url: "url";
            }>;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            host: z.ZodOptional<z.ZodString>;
            port: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
            extraCredential: z.ZodOptional<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        generatedSecret: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly createBatch: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        logSourceId: z.ZodString;
        streams: z.ZodArray<z.ZodObject<{
            config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        accepted: z.ZodArray<z.ZodObject<{
            streamId: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly volumeStats: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        logSourceId: z.ZodString;
        startDate: z.ZodString;
        endDate: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        stats: z.ZodArray<z.ZodObject<{
            streamId: z.ZodString;
            totalBytes: z.ZodNumber;
            logCount: z.ZodNumber;
            bytesPerHour: z.ZodNumber;
            lastIngestedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly get: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        streamId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        stream: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodOptional<z.ZodString>;
            logSourceId: z.ZodString;
            displayName: z.ZodNullable<z.ZodString>;
            config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            status: z.ZodEnum<{
                active: "active";
                error: "error";
                pending: "pending";
                provisioning: "provisioning";
            }>;
            errorMessage: z.ZodNullable<z.ZodString>;
            enabled: z.ZodBoolean;
            createdAt: z.ZodString;
            endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodEnum<{
                    endpoint: "endpoint";
                    listener: "listener";
                    logs: "logs";
                    metrics: "metrics";
                    traces: "traces";
                }>;
                kind: z.ZodEnum<{
                    hostPort: "hostPort";
                    url: "url";
                }>;
                label: z.ZodOptional<z.ZodString>;
                url: z.ZodOptional<z.ZodString>;
                host: z.ZodOptional<z.ZodString>;
                port: z.ZodOptional<z.ZodNumber>;
                description: z.ZodOptional<z.ZodString>;
                extraCredential: z.ZodOptional<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                scheme: z.ZodString;
                mode: z.ZodEnum<{
                    enforce: "enforce";
                    shadow: "shadow";
                }>;
                secrets: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    last4: z.ZodString;
                    createdAt: z.ZodString;
                    retiresAt: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                needsSecret: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly update: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        streamId: z.ZodString;
        enabled: z.ZodOptional<z.ZodBoolean>;
        signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            custom: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                signatureHeader: z.ZodString;
                algorithm: z.ZodEnum<{
                    sha1: "sha1";
                    sha256: "sha256";
                    sha512: "sha512";
                }>;
                encoding: z.ZodEnum<{
                    base64: "base64";
                    hex: "hex";
                }>;
                prefix: z.ZodOptional<z.ZodString>;
                timestamp: z.ZodOptional<z.ZodObject<{
                    header: z.ZodString;
                    unit: z.ZodEnum<{
                        ms: "ms";
                        s: "s";
                    }>;
                    toleranceSeconds: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>>>;
            secret: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
                generate: z.ZodLiteral<true>;
            }, z.core.$strict>, z.ZodObject<{
                value: z.ZodString;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>, z.ZodObject<{
        stream: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodOptional<z.ZodString>;
            logSourceId: z.ZodString;
            displayName: z.ZodNullable<z.ZodString>;
            config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            status: z.ZodEnum<{
                active: "active";
                error: "error";
                pending: "pending";
                provisioning: "provisioning";
            }>;
            errorMessage: z.ZodNullable<z.ZodString>;
            enabled: z.ZodBoolean;
            createdAt: z.ZodString;
            endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodEnum<{
                    endpoint: "endpoint";
                    listener: "listener";
                    logs: "logs";
                    metrics: "metrics";
                    traces: "traces";
                }>;
                kind: z.ZodEnum<{
                    hostPort: "hostPort";
                    url: "url";
                }>;
                label: z.ZodOptional<z.ZodString>;
                url: z.ZodOptional<z.ZodString>;
                host: z.ZodOptional<z.ZodString>;
                port: z.ZodOptional<z.ZodNumber>;
                description: z.ZodOptional<z.ZodString>;
                extraCredential: z.ZodOptional<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                scheme: z.ZodString;
                mode: z.ZodEnum<{
                    enforce: "enforce";
                    shadow: "shadow";
                }>;
                secrets: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    last4: z.ZodString;
                    createdAt: z.ZodString;
                    retiresAt: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                needsSecret: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
        generatedSecret: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly delete: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        streamId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        success: z.ZodBoolean;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly retry: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        streamId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        success: z.ZodLiteral<true>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly reassign: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        streamId: z.ZodString;
        targetLogSourceId: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        stream: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodOptional<z.ZodString>;
            logSourceId: z.ZodString;
            displayName: z.ZodNullable<z.ZodString>;
            config: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            status: z.ZodEnum<{
                active: "active";
                error: "error";
                pending: "pending";
                provisioning: "provisioning";
            }>;
            errorMessage: z.ZodNullable<z.ZodString>;
            enabled: z.ZodBoolean;
            createdAt: z.ZodString;
            endpointCards: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodEnum<{
                    endpoint: "endpoint";
                    listener: "listener";
                    logs: "logs";
                    metrics: "metrics";
                    traces: "traces";
                }>;
                kind: z.ZodEnum<{
                    hostPort: "hostPort";
                    url: "url";
                }>;
                label: z.ZodOptional<z.ZodString>;
                url: z.ZodOptional<z.ZodString>;
                host: z.ZodOptional<z.ZodString>;
                port: z.ZodOptional<z.ZodNumber>;
                description: z.ZodOptional<z.ZodString>;
                extraCredential: z.ZodOptional<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            signatureVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                scheme: z.ZodString;
                mode: z.ZodEnum<{
                    enforce: "enforce";
                    shadow: "shadow";
                }>;
                secrets: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    last4: z.ZodString;
                    createdAt: z.ZodString;
                    retiresAt: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                needsSecret: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly rotateSecret: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        streamId: z.ZodString;
        secret: z.ZodUnion<readonly [z.ZodObject<{
            generate: z.ZodLiteral<true>;
        }, z.core.$strict>, z.ZodObject<{
            value: z.ZodString;
        }, z.core.$strict>]>;
        gracePeriodSeconds: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        signatureVerification: z.ZodNullable<z.ZodObject<{
            scheme: z.ZodString;
            mode: z.ZodEnum<{
                enforce: "enforce";
                shadow: "shadow";
            }>;
            secrets: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                last4: z.ZodString;
                createdAt: z.ZodString;
                retiresAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            needsSecret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        generatedSecret: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly signatureSecrets: {
        readonly remove: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            streamId: z.ZodString;
            secretId: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            signatureVerification: z.ZodNullable<z.ZodObject<{
                scheme: z.ZodString;
                mode: z.ZodEnum<{
                    enforce: "enforce";
                    shadow: "shadow";
                }>;
                secrets: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    last4: z.ZodString;
                    createdAt: z.ZodString;
                    retiresAt: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                needsSecret: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    };
};
