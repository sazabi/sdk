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
export declare const RecommendationSchema: z.ZodObject<{
    projectId: z.ZodString;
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
}, z.core.$strip>;
export type Recommendation = z.infer<typeof RecommendationSchema>;
export declare const ListRecommendationsInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    componentId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ListRecommendationsInput = z.infer<typeof ListRecommendationsInputSchema>;
export declare const ListRecommendationsOutputSchema: z.ZodObject<{
    recommendations: z.ZodArray<z.ZodObject<{
        projectId: z.ZodString;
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
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListRecommendationsOutput = z.infer<typeof ListRecommendationsOutputSchema>;
export declare const listRecommendations: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    componentId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    recommendations: z.ZodArray<z.ZodObject<{
        projectId: z.ZodString;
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
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
