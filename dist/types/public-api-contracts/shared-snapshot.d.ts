import { z } from "zod";
export declare const GetSharedSnapshotInputSchema: z.ZodObject<{
    id: z.ZodUUID;
}, z.core.$strip>;
export declare const SharedSnapshotPartSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"message">;
    message: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"summary">;
    summary: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"concise_response">;
    summary: z.ZodString;
    fullResponse: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"reasoning">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"tool_call">;
    name: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"fork">;
    sourceThreadTitle: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"artifact">;
    name: z.ZodLiteral<"mdx">;
    ref: z.ZodString;
    data: z.ZodOptional<z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        engine: z.ZodOptional<z.ZodLiteral<"mdx-runtime">>;
        source: z.ZodOptional<z.ZodString>;
        document: z.ZodOptional<z.ZodObject<{
            version: z.ZodLiteral<1>;
            root: z.ZodType<import("../mdx-document-protocol/index.js").SazabiMdxRootNode, unknown, z.core.$ZodTypeInternals<import("../mdx-document-protocol/index.js").SazabiMdxRootNode, unknown>>;
            componentNames: z.ZodArray<z.ZodString>;
            limits: z.ZodObject<{
                maxSourceLength: z.ZodNumber;
                maxNodeCount: z.ZodNumber;
                maxComponentCount: z.ZodNumber;
                maxTableRows: z.ZodNumber;
                maxChartPoints: z.ZodNumber;
                maxPropPayloadSize: z.ZodNumber;
                maxComponentDepth: z.ZodNumber;
                maxCodeBlockLength: z.ZodNumber;
                maxTextLength: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>], "type">;
export declare const SharedSnapshotMessageSchema: z.ZodObject<{
    id: z.ZodString;
    role: z.ZodEnum<{
        assistant: "assistant";
        system: "system";
        user: "user";
    }>;
    content: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"message">;
        message: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"summary">;
        summary: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"concise_response">;
        summary: z.ZodString;
        fullResponse: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"reasoning">;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"tool_call">;
        name: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"fork">;
        sourceThreadTitle: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"artifact">;
        name: z.ZodLiteral<"mdx">;
        ref: z.ZodString;
        data: z.ZodOptional<z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            engine: z.ZodOptional<z.ZodLiteral<"mdx-runtime">>;
            source: z.ZodOptional<z.ZodString>;
            document: z.ZodOptional<z.ZodObject<{
                version: z.ZodLiteral<1>;
                root: z.ZodType<import("../mdx-document-protocol/index.js").SazabiMdxRootNode, unknown, z.core.$ZodTypeInternals<import("../mdx-document-protocol/index.js").SazabiMdxRootNode, unknown>>;
                componentNames: z.ZodArray<z.ZodString>;
                limits: z.ZodObject<{
                    maxSourceLength: z.ZodNumber;
                    maxNodeCount: z.ZodNumber;
                    maxComponentCount: z.ZodNumber;
                    maxTableRows: z.ZodNumber;
                    maxChartPoints: z.ZodNumber;
                    maxPropPayloadSize: z.ZodNumber;
                    maxComponentDepth: z.ZodNumber;
                    maxCodeBlockLength: z.ZodNumber;
                    maxTextLength: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>], "type">>;
    status: z.ZodEnum<{
        cancelled: "cancelled";
        completed: "completed";
        failed: "failed";
        pending: "pending";
        queued: "queued";
        streaming: "streaming";
    }>;
    createdAt: z.ZodISODateTime;
    authorName: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const SharedSnapshotIssueSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<{
        ignored: "ignored";
        open: "open";
        resolved: "resolved";
    }>;
    severity: z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>;
    componentName: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    mutedAt: z.ZodNullable<z.ZodString>;
    muteHitCount: z.ZodNumber;
    locked: z.ZodBoolean;
    issueThreadId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const GetSharedSnapshotOutputSchema: z.ZodObject<{
    snapshot: z.ZodObject<{
        title: z.ZodString;
    }, z.core.$strip>;
    messages: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        role: z.ZodEnum<{
            assistant: "assistant";
            system: "system";
            user: "user";
        }>;
        content: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"message">;
            message: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"summary">;
            summary: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"concise_response">;
            summary: z.ZodString;
            fullResponse: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"reasoning">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"tool_call">;
            name: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"fork">;
            sourceThreadTitle: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"artifact">;
            name: z.ZodLiteral<"mdx">;
            ref: z.ZodString;
            data: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                engine: z.ZodOptional<z.ZodLiteral<"mdx-runtime">>;
                source: z.ZodOptional<z.ZodString>;
                document: z.ZodOptional<z.ZodObject<{
                    version: z.ZodLiteral<1>;
                    root: z.ZodType<import("../mdx-document-protocol/index.js").SazabiMdxRootNode, unknown, z.core.$ZodTypeInternals<import("../mdx-document-protocol/index.js").SazabiMdxRootNode, unknown>>;
                    componentNames: z.ZodArray<z.ZodString>;
                    limits: z.ZodObject<{
                        maxSourceLength: z.ZodNumber;
                        maxNodeCount: z.ZodNumber;
                        maxComponentCount: z.ZodNumber;
                        maxTableRows: z.ZodNumber;
                        maxChartPoints: z.ZodNumber;
                        maxPropPayloadSize: z.ZodNumber;
                        maxComponentDepth: z.ZodNumber;
                        maxCodeBlockLength: z.ZodNumber;
                        maxTextLength: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>], "type">>;
        status: z.ZodEnum<{
            cancelled: "cancelled";
            completed: "completed";
            failed: "failed";
            pending: "pending";
            queued: "queued";
            streaming: "streaming";
        }>;
        createdAt: z.ZodISODateTime;
        authorName: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    issues: z.ZodRecord<z.ZodString, z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            ignored: "ignored";
            open: "open";
            resolved: "resolved";
        }>;
        severity: z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        locked: z.ZodBoolean;
        issueThreadId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GetSharedSnapshotOutput = z.infer<typeof GetSharedSnapshotOutputSchema>;
export type SharedSnapshotPart = z.infer<typeof SharedSnapshotPartSchema>;
