import { z } from "zod";
export declare const RecommendationKindSchema: z.ZodEnum<{
    integration: "integration";
    log_source: "log_source";
    mcp_connector: "mcp_connector";
    repository: "repository";
    sandbox_cli: "sandbox_cli";
}>;
export type RecommendationKind = z.infer<typeof RecommendationKindSchema>;
export declare const RecommendationStatusSchema: z.ZodEnum<{
    connected: "connected";
    recommended: "recommended";
}>;
export type RecommendationStatus = z.infer<typeof RecommendationStatusSchema>;
/**
 * The evidence a recommendation can cite. The agent's review states its own
 * sources per recommendation; `repo`, `slack` and `website` keep the meaning
 * the retired analyses gave them, so rows they wrote still read.
 *
 * - `repo`: code, CI deploy runs, or infrastructure code in a repository.
 * - `logs`: Sazabi intake — the service's own lines or other services' lines
 *   calling it.
 * - `connection`: a connected MCP connector, sandbox CLI, cloud account or
 *   integration reports the resource live.
 * - `website`: the customer's website or a live check of their production
 *   domain.
 * - `slack`: the team's Slack discussion.
 */
export declare const RecommendationSignalSourceSchema: z.ZodEnum<{
    connection: "connection";
    logs: "logs";
    repo: "repo";
    slack: "slack";
    website: "website";
}>;
export type RecommendationSignalSource = z.infer<typeof RecommendationSignalSourceSchema>;
export declare const RecommendationProvenanceSchema: z.ZodObject<{
    signalSources: z.ZodArray<z.ZodEnum<{
        connection: "connection";
        logs: "logs";
        repo: "repo";
        slack: "slack";
        website: "website";
    }>>;
    repositories: z.ZodArray<z.ZodObject<{
        sourceType: z.ZodLiteral<"repo">;
        sourceKey: z.ZodString;
        firstSeenAt: z.ZodString;
        lastSeenAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type RecommendationProvenance = z.infer<typeof RecommendationProvenanceSchema>;
declare const ConnectionRecommendationSchema: z.ZodObject<{
    projectId: z.ZodString;
    id: z.ZodString;
    type: z.ZodLiteral<"connection">;
    title: z.ZodString;
    scope: z.ZodEnum<{
        organization: "organization";
        project: "project";
        user: "user";
    }>;
    kind: z.ZodEnum<{
        integration: "integration";
        log_source: "log_source";
        mcp_connector: "mcp_connector";
        repository: "repository";
        sandbox_cli: "sandbox_cli";
    }>;
    targetId: z.ZodString;
    reason: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<{
        connected: "connected";
        recommended: "recommended";
    }>;
    priority: z.ZodNumber;
    components: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
    provenance: z.ZodObject<{
        signalSources: z.ZodArray<z.ZodEnum<{
            connection: "connection";
            logs: "logs";
            repo: "repo";
            slack: "slack";
            website: "website";
        }>>;
        repositories: z.ZodArray<z.ZodObject<{
            sourceType: z.ZodLiteral<"repo">;
            sourceKey: z.ZodString;
            firstSeenAt: z.ZodString;
            lastSeenAt: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    dismissed: z.ZodBoolean;
}, z.core.$strip>;
export type ConnectionRecommendation = z.infer<typeof ConnectionRecommendationSchema>;
/**
 * Something to do inside Sazabi that ends in a command. It comes from a fixed
 * list in code with a fixed priority, stores nothing, and has no kind,
 * components or evidence.
 */
declare const ActionRecommendationSchema: z.ZodObject<{
    projectId: z.ZodNullable<z.ZodString>;
    id: z.ZodString;
    type: z.ZodLiteral<"action">;
    title: z.ZodString;
    scope: z.ZodEnum<{
        organization: "organization";
        project: "project";
        user: "user";
    }>;
    reason: z.ZodNullable<z.ZodString>;
    key: z.ZodString;
    priority: z.ZodNumber;
    status: z.ZodEnum<{
        done: "done";
        recommended: "recommended";
    }>;
    dismissed: z.ZodBoolean;
}, z.core.$strip>;
export type ActionRecommendation = z.infer<typeof ActionRecommendationSchema>;
/** A recommendation of either type; read `type` before the fields below the common ones. */
export declare const RecommendationSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    projectId: z.ZodString;
    id: z.ZodString;
    type: z.ZodLiteral<"connection">;
    title: z.ZodString;
    scope: z.ZodEnum<{
        organization: "organization";
        project: "project";
        user: "user";
    }>;
    kind: z.ZodEnum<{
        integration: "integration";
        log_source: "log_source";
        mcp_connector: "mcp_connector";
        repository: "repository";
        sandbox_cli: "sandbox_cli";
    }>;
    targetId: z.ZodString;
    reason: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<{
        connected: "connected";
        recommended: "recommended";
    }>;
    priority: z.ZodNumber;
    components: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
    provenance: z.ZodObject<{
        signalSources: z.ZodArray<z.ZodEnum<{
            connection: "connection";
            logs: "logs";
            repo: "repo";
            slack: "slack";
            website: "website";
        }>>;
        repositories: z.ZodArray<z.ZodObject<{
            sourceType: z.ZodLiteral<"repo">;
            sourceKey: z.ZodString;
            firstSeenAt: z.ZodString;
            lastSeenAt: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    dismissed: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    projectId: z.ZodNullable<z.ZodString>;
    id: z.ZodString;
    type: z.ZodLiteral<"action">;
    title: z.ZodString;
    scope: z.ZodEnum<{
        organization: "organization";
        project: "project";
        user: "user";
    }>;
    reason: z.ZodNullable<z.ZodString>;
    key: z.ZodString;
    priority: z.ZodNumber;
    status: z.ZodEnum<{
        done: "done";
        recommended: "recommended";
    }>;
    dismissed: z.ZodBoolean;
}, z.core.$strip>], "type">;
export type Recommendation = z.infer<typeof RecommendationSchema>;
export declare const ListRecommendationsInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    componentId: z.ZodOptional<z.ZodString>;
    includeDismissed: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>;
export type ListRecommendationsInput = z.infer<typeof ListRecommendationsInputSchema>;
export declare const ListRecommendationsOutputSchema: z.ZodObject<{
    recommendations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        projectId: z.ZodString;
        id: z.ZodString;
        type: z.ZodLiteral<"connection">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        kind: z.ZodEnum<{
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            repository: "repository";
            sandbox_cli: "sandbox_cli";
        }>;
        targetId: z.ZodString;
        reason: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            connected: "connected";
            recommended: "recommended";
        }>;
        priority: z.ZodNumber;
        components: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>>;
        provenance: z.ZodObject<{
            signalSources: z.ZodArray<z.ZodEnum<{
                connection: "connection";
                logs: "logs";
                repo: "repo";
                slack: "slack";
                website: "website";
            }>>;
            repositories: z.ZodArray<z.ZodObject<{
                sourceType: z.ZodLiteral<"repo">;
                sourceKey: z.ZodString;
                firstSeenAt: z.ZodString;
                lastSeenAt: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        projectId: z.ZodNullable<z.ZodString>;
        id: z.ZodString;
        type: z.ZodLiteral<"action">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        reason: z.ZodNullable<z.ZodString>;
        key: z.ZodString;
        priority: z.ZodNumber;
        status: z.ZodEnum<{
            done: "done";
            recommended: "recommended";
        }>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>], "type">>;
}, z.core.$strip>;
export type ListRecommendationsOutput = z.infer<typeof ListRecommendationsOutputSchema>;
export declare const GetRecommendationInputSchema: z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type GetRecommendationInput = z.infer<typeof GetRecommendationInputSchema>;
export declare const GetRecommendationOutputSchema: z.ZodObject<{
    recommendation: z.ZodDiscriminatedUnion<[z.ZodObject<{
        projectId: z.ZodString;
        id: z.ZodString;
        type: z.ZodLiteral<"connection">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        kind: z.ZodEnum<{
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            repository: "repository";
            sandbox_cli: "sandbox_cli";
        }>;
        targetId: z.ZodString;
        reason: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            connected: "connected";
            recommended: "recommended";
        }>;
        priority: z.ZodNumber;
        components: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>>;
        provenance: z.ZodObject<{
            signalSources: z.ZodArray<z.ZodEnum<{
                connection: "connection";
                logs: "logs";
                repo: "repo";
                slack: "slack";
                website: "website";
            }>>;
            repositories: z.ZodArray<z.ZodObject<{
                sourceType: z.ZodLiteral<"repo">;
                sourceKey: z.ZodString;
                firstSeenAt: z.ZodString;
                lastSeenAt: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        projectId: z.ZodNullable<z.ZodString>;
        id: z.ZodString;
        type: z.ZodLiteral<"action">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        reason: z.ZodNullable<z.ZodString>;
        key: z.ZodString;
        priority: z.ZodNumber;
        status: z.ZodEnum<{
            done: "done";
            recommended: "recommended";
        }>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>], "type">;
}, z.core.$strip>;
export type GetRecommendationOutput = z.infer<typeof GetRecommendationOutputSchema>;
export declare const listRecommendations: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    componentId: z.ZodOptional<z.ZodString>;
    includeDismissed: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>, z.ZodObject<{
    recommendations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        projectId: z.ZodString;
        id: z.ZodString;
        type: z.ZodLiteral<"connection">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        kind: z.ZodEnum<{
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            repository: "repository";
            sandbox_cli: "sandbox_cli";
        }>;
        targetId: z.ZodString;
        reason: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            connected: "connected";
            recommended: "recommended";
        }>;
        priority: z.ZodNumber;
        components: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>>;
        provenance: z.ZodObject<{
            signalSources: z.ZodArray<z.ZodEnum<{
                connection: "connection";
                logs: "logs";
                repo: "repo";
                slack: "slack";
                website: "website";
            }>>;
            repositories: z.ZodArray<z.ZodObject<{
                sourceType: z.ZodLiteral<"repo">;
                sourceKey: z.ZodString;
                firstSeenAt: z.ZodString;
                lastSeenAt: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        projectId: z.ZodNullable<z.ZodString>;
        id: z.ZodString;
        type: z.ZodLiteral<"action">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        reason: z.ZodNullable<z.ZodString>;
        key: z.ZodString;
        priority: z.ZodNumber;
        status: z.ZodEnum<{
            done: "done";
            recommended: "recommended";
        }>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>], "type">>;
}, z.core.$strip>, "api">;
export declare const getRecommendation: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    recommendation: z.ZodDiscriminatedUnion<[z.ZodObject<{
        projectId: z.ZodString;
        id: z.ZodString;
        type: z.ZodLiteral<"connection">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        kind: z.ZodEnum<{
            integration: "integration";
            log_source: "log_source";
            mcp_connector: "mcp_connector";
            repository: "repository";
            sandbox_cli: "sandbox_cli";
        }>;
        targetId: z.ZodString;
        reason: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            connected: "connected";
            recommended: "recommended";
        }>;
        priority: z.ZodNumber;
        components: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>>;
        provenance: z.ZodObject<{
            signalSources: z.ZodArray<z.ZodEnum<{
                connection: "connection";
                logs: "logs";
                repo: "repo";
                slack: "slack";
                website: "website";
            }>>;
            repositories: z.ZodArray<z.ZodObject<{
                sourceType: z.ZodLiteral<"repo">;
                sourceKey: z.ZodString;
                firstSeenAt: z.ZodString;
                lastSeenAt: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        projectId: z.ZodNullable<z.ZodString>;
        id: z.ZodString;
        type: z.ZodLiteral<"action">;
        title: z.ZodString;
        scope: z.ZodEnum<{
            organization: "organization";
            project: "project";
            user: "user";
        }>;
        reason: z.ZodNullable<z.ZodString>;
        key: z.ZodString;
        priority: z.ZodNumber;
        status: z.ZodEnum<{
            done: "done";
            recommended: "recommended";
        }>;
        dismissed: z.ZodBoolean;
    }, z.core.$strip>], "type">;
}, z.core.$strip>, "api">;
/** Longest dismissable id: well past any real `connection:repository:<owner/name>`. */
export declare const MAX_RECOMMENDATION_ID_LENGTH = 512;
export declare const DismissRecommendationInputSchema: z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>;
export type DismissRecommendationInput = z.infer<typeof DismissRecommendationInputSchema>;
export declare const DismissRecommendationOutputSchema: z.ZodObject<{
    id: z.ZodString;
    dismissed: z.ZodBoolean;
    dismissedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type DismissRecommendationOutput = z.infer<typeof DismissRecommendationOutputSchema>;
export declare const dismissRecommendation: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    dismissed: z.ZodBoolean;
    dismissedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const undismissRecommendation: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    dismissed: z.ZodBoolean;
    dismissedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export {};
