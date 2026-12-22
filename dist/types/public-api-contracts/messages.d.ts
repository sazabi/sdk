import { z } from "zod";
import { type RunResult } from "./runs.js";
/**
 * Input schema for listing messages in a thread
 */
export declare const ListMessagesInputSchema: z.ZodObject<{
    threadId: z.ZodString;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Output schema for listing messages
 */
export declare const ListMessagesOutputSchema: z.ZodObject<{
    messages: z.ZodArray<z.ZodObject<{
        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            originalName: z.ZodString;
            mimeType: z.ZodString;
            size: z.ZodNumber;
        }, z.core.$strip>>>;
        id: z.ZodString;
        role: z.ZodEnum<{
            assistant: "assistant";
            user: "user";
        }>;
        content: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<"message">;
            message: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"reasoning">;
            status: z.ZodOptional<z.ZodEnum<{
                complete: "complete";
                in_progress: "in_progress";
            }>>;
            reasoningTokens: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"tool_call">;
            name: z.ZodString;
            params: z.ZodOptional<z.ZodAny>;
            result: z.ZodOptional<z.ZodAny>;
            status: z.ZodOptional<z.ZodEnum<{
                error: "error";
                in_progress: "in_progress";
                success: "success";
                unknown: "unknown";
            }>>;
            toolCallId: z.ZodOptional<z.ZodString>;
            durationMs: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"artifact">;
            name: z.ZodEnum<{
                mdx: "mdx";
            }>;
            data: z.ZodOptional<z.ZodAny>;
            toolCallId: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"fork">;
            sourceThreadId: z.ZodString;
            sourceMessageId: z.ZodString;
            sourceThreadTitle: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"summary">;
            summary: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"slack_context">;
            channelId: z.ZodString;
            isTruncated: z.ZodOptional<z.ZodBoolean>;
            messages: z.ZodArray<z.ZodObject<{
                timestamp: z.ZodString;
                slackUserId: z.ZodOptional<z.ZodString>;
                displayName: z.ZodString;
                text: z.ZodString;
                isBot: z.ZodBoolean;
                files: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    mimetype: z.ZodString;
                    size: z.ZodOptional<z.ZodNumber>;
                    attachmentId: z.ZodOptional<z.ZodString>;
                    ingestionStatus: z.ZodOptional<z.ZodEnum<{
                        attached: "attached";
                        oversized: "oversized";
                        skipped: "skipped";
                        unavailable: "unavailable";
                        unsupported: "unsupported";
                    }>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"teams_context">;
            conversationId: z.ZodString;
            isTruncated: z.ZodOptional<z.ZodBoolean>;
            messages: z.ZodArray<z.ZodObject<{
                activityId: z.ZodOptional<z.ZodString>;
                displayName: z.ZodString;
                text: z.ZodString;
                isBot: z.ZodBoolean;
                createdDateTime: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
        source: z.ZodEnum<{
            agent: "agent";
            api: "api";
            app: "app";
            bitbucket: "bitbucket";
            cli: "cli";
            discord: "discord";
            gitcafe: "gitcafe";
            github: "github";
            linear: "linear";
            mcp: "mcp";
            sdk: "sdk";
            slack: "slack";
            system: "system";
            teams: "teams";
            web: "web";
        }>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
/**
 * Input schema for appending a message to a thread
 */
export declare const AppendMessageInputSchema: z.ZodObject<{
    attachmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    threadId: z.ZodString;
    delivery: z.ZodOptional<z.ZodEnum<{
        queue: "queue";
        steer: "steer";
    }>>;
    message: z.ZodString;
    wait: z.ZodDefault<z.ZodBoolean>;
    timeoutSeconds: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const MessageDeliverySchema: z.ZodObject<{
    mode: z.ZodEnum<{
        queue: "queue";
        started: "started";
        steer: "steer";
    }>;
    state: z.ZodEnum<{
        applied: "applied";
        cancelled: "cancelled";
        claimed: "claimed";
        completed: "completed";
        not_applied: "not_applied";
        pending: "pending";
        processing: "processing";
        queued: "queued";
    }>;
    targetRunId: z.ZodOptional<z.ZodString>;
    consumingRunId: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const GetMessageInputSchema: z.ZodObject<{
    messageId: z.ZodString;
}, z.core.$strip>;
/** New message results do not republish dormant physical-run failure names. */
export declare const toMessageRunResult: (result: RunResult) => {
    failureRetryable: boolean | null;
    completed: boolean;
    threadId: string;
    runId: string;
    messageId?: string | undefined;
    status: "aborted" | "completed" | "error" | "processing" | "queued";
    response: string | null;
    failureClass: "billing_account_missing" | "billing_admission_unavailable" | "cancelled" | "credit_balance_depleted" | "credit_balance_missing" | "grpc_message_too_large" | "permission" | "policy" | "provider" | "provider_rejected" | "rate_limit" | "sandbox_concurrency" | "sandbox_failed" | "sandbox_missing" | "subscription_blocked" | "subscription_missing" | "timeout" | "tool_failed" | "unknown" | "workflow_died" | "workflow_start_failed" | null;
};
export declare const GetMessageOutputSchema: z.ZodObject<{
    failureRetryable: z.ZodNullable<z.ZodBoolean>;
    completed: z.ZodBoolean;
    threadId: z.ZodString;
    runId: z.ZodString;
    status: z.ZodEnum<{
        aborted: "aborted";
        completed: "completed";
        error: "error";
        processing: "processing";
        queued: "queued";
    }>;
    response: z.ZodNullable<z.ZodString>;
    failureClass: z.ZodNullable<z.ZodEnum<{
        billing_account_missing: "billing_account_missing";
        billing_admission_unavailable: "billing_admission_unavailable";
        cancelled: "cancelled";
        credit_balance_depleted: "credit_balance_depleted";
        credit_balance_missing: "credit_balance_missing";
        grpc_message_too_large: "grpc_message_too_large";
        permission: "permission";
        policy: "policy";
        provider: "provider";
        provider_rejected: "provider_rejected";
        rate_limit: "rate_limit";
        sandbox_concurrency: "sandbox_concurrency";
        sandbox_failed: "sandbox_failed";
        sandbox_missing: "sandbox_missing";
        subscription_blocked: "subscription_blocked";
        subscription_missing: "subscription_missing";
        timeout: "timeout";
        tool_failed: "tool_failed";
        unknown: "unknown";
        workflow_died: "workflow_died";
        workflow_start_failed: "workflow_start_failed";
    }>>;
    messageId: z.ZodString;
    delivery: z.ZodObject<{
        mode: z.ZodEnum<{
            queue: "queue";
            started: "started";
            steer: "steer";
        }>;
        state: z.ZodEnum<{
            applied: "applied";
            cancelled: "cancelled";
            claimed: "claimed";
            completed: "completed";
            not_applied: "not_applied";
            pending: "pending";
            processing: "processing";
            queued: "queued";
        }>;
        targetRunId: z.ZodOptional<z.ZodString>;
        consumingRunId: z.ZodOptional<z.ZodString>;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const CancelMessageInputSchema: z.ZodObject<{
    messageId: z.ZodString;
    threadId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const CancelMessageOutputSchema: z.ZodObject<{
    outcome: z.ZodEnum<{
        already_settled: "already_settled";
        cancelled: "cancelled";
        consumption_started: "consumption_started";
    }>;
    success: z.ZodBoolean;
}, z.core.$strip>;
export declare const getMessage: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    messageId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    failureRetryable: z.ZodNullable<z.ZodBoolean>;
    completed: z.ZodBoolean;
    threadId: z.ZodString;
    runId: z.ZodString;
    status: z.ZodEnum<{
        aborted: "aborted";
        completed: "completed";
        error: "error";
        processing: "processing";
        queued: "queued";
    }>;
    response: z.ZodNullable<z.ZodString>;
    failureClass: z.ZodNullable<z.ZodEnum<{
        billing_account_missing: "billing_account_missing";
        billing_admission_unavailable: "billing_admission_unavailable";
        cancelled: "cancelled";
        credit_balance_depleted: "credit_balance_depleted";
        credit_balance_missing: "credit_balance_missing";
        grpc_message_too_large: "grpc_message_too_large";
        permission: "permission";
        policy: "policy";
        provider: "provider";
        provider_rejected: "provider_rejected";
        rate_limit: "rate_limit";
        sandbox_concurrency: "sandbox_concurrency";
        sandbox_failed: "sandbox_failed";
        sandbox_missing: "sandbox_missing";
        subscription_blocked: "subscription_blocked";
        subscription_missing: "subscription_missing";
        timeout: "timeout";
        tool_failed: "tool_failed";
        unknown: "unknown";
        workflow_died: "workflow_died";
        workflow_start_failed: "workflow_start_failed";
    }>>;
    messageId: z.ZodString;
    delivery: z.ZodObject<{
        mode: z.ZodEnum<{
            queue: "queue";
            started: "started";
            steer: "steer";
        }>;
        state: z.ZodEnum<{
            applied: "applied";
            cancelled: "cancelled";
            claimed: "claimed";
            completed: "completed";
            not_applied: "not_applied";
            pending: "pending";
            processing: "processing";
            queued: "queued";
        }>;
        targetRunId: z.ZodOptional<z.ZodString>;
        consumingRunId: z.ZodOptional<z.ZodString>;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const cancelMessage: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    messageId: z.ZodString;
    threadId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    outcome: z.ZodEnum<{
        already_settled: "already_settled";
        cancelled: "cancelled";
        consumption_started: "consumption_started";
    }>;
    success: z.ZodBoolean;
}, z.core.$strip>, "api">;
/**
 * Output schema for deferred message append responses.
 */
export declare const AppendMessageOutputSchema: z.ZodObject<{
    failureClass: z.ZodNullable<z.ZodEnum<{
        ambient_denied: "ambient_denied";
        billing_account_missing: "billing_account_missing";
        billing_admission_unavailable: "billing_admission_unavailable";
        cancelled: "cancelled";
        credit_balance_depleted: "credit_balance_depleted";
        credit_balance_missing: "credit_balance_missing";
        grpc_message_too_large: "grpc_message_too_large";
        permission: "permission";
        policy: "policy";
        provider: "provider";
        provider_rejected: "provider_rejected";
        rate_limit: "rate_limit";
        sandbox_concurrency: "sandbox_concurrency";
        sandbox_failed: "sandbox_failed";
        sandbox_missing: "sandbox_missing";
        subscription_blocked: "subscription_blocked";
        subscription_missing: "subscription_missing";
        timeout: "timeout";
        tool_failed: "tool_failed";
        unknown: "unknown";
        workflow_died: "workflow_died";
        workflow_start_failed: "workflow_start_failed";
    }>>;
    failureRetryable: z.ZodNullable<z.ZodBoolean>;
    completed: z.ZodBoolean;
    threadId: z.ZodString;
    runId: z.ZodString;
    messageId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        aborted: "aborted";
        completed: "completed";
        error: "error";
        processing: "processing";
        queued: "queued";
    }>;
    response: z.ZodNullable<z.ZodString>;
    delivery: z.ZodOptional<z.ZodObject<{
        mode: z.ZodEnum<{
            queue: "queue";
            started: "started";
            steer: "steer";
        }>;
        state: z.ZodEnum<{
            applied: "applied";
            cancelled: "cancelled";
            claimed: "claimed";
            completed: "completed";
            not_applied: "not_applied";
            pending: "pending";
            processing: "processing";
            queued: "queued";
        }>;
        targetRunId: z.ZodOptional<z.ZodString>;
        consumingRunId: z.ZodOptional<z.ZodString>;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListMessagesInput = z.infer<typeof ListMessagesInputSchema>;
export type ListMessagesOutput = z.infer<typeof ListMessagesOutputSchema>;
export type AppendMessageInput = z.infer<typeof AppendMessageInputSchema>;
export type AppendMessageOutput = z.infer<typeof AppendMessageOutputSchema>;
/**
 * Contract definition for messages.list.
 */
export declare const listMessages: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    threadId: z.ZodString;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    messages: z.ZodArray<z.ZodObject<{
        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            originalName: z.ZodString;
            mimeType: z.ZodString;
            size: z.ZodNumber;
        }, z.core.$strip>>>;
        id: z.ZodString;
        role: z.ZodEnum<{
            assistant: "assistant";
            user: "user";
        }>;
        content: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<"message">;
            message: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"reasoning">;
            status: z.ZodOptional<z.ZodEnum<{
                complete: "complete";
                in_progress: "in_progress";
            }>>;
            reasoningTokens: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"tool_call">;
            name: z.ZodString;
            params: z.ZodOptional<z.ZodAny>;
            result: z.ZodOptional<z.ZodAny>;
            status: z.ZodOptional<z.ZodEnum<{
                error: "error";
                in_progress: "in_progress";
                success: "success";
                unknown: "unknown";
            }>>;
            toolCallId: z.ZodOptional<z.ZodString>;
            durationMs: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"artifact">;
            name: z.ZodEnum<{
                mdx: "mdx";
            }>;
            data: z.ZodOptional<z.ZodAny>;
            toolCallId: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"fork">;
            sourceThreadId: z.ZodString;
            sourceMessageId: z.ZodString;
            sourceThreadTitle: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"summary">;
            summary: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"slack_context">;
            channelId: z.ZodString;
            isTruncated: z.ZodOptional<z.ZodBoolean>;
            messages: z.ZodArray<z.ZodObject<{
                timestamp: z.ZodString;
                slackUserId: z.ZodOptional<z.ZodString>;
                displayName: z.ZodString;
                text: z.ZodString;
                isBot: z.ZodBoolean;
                files: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    mimetype: z.ZodString;
                    size: z.ZodOptional<z.ZodNumber>;
                    attachmentId: z.ZodOptional<z.ZodString>;
                    ingestionStatus: z.ZodOptional<z.ZodEnum<{
                        attached: "attached";
                        oversized: "oversized";
                        skipped: "skipped";
                        unavailable: "unavailable";
                        unsupported: "unsupported";
                    }>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"teams_context">;
            conversationId: z.ZodString;
            isTruncated: z.ZodOptional<z.ZodBoolean>;
            messages: z.ZodArray<z.ZodObject<{
                activityId: z.ZodOptional<z.ZodString>;
                displayName: z.ZodString;
                text: z.ZodString;
                isBot: z.ZodBoolean;
                createdDateTime: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
        source: z.ZodEnum<{
            agent: "agent";
            api: "api";
            app: "app";
            bitbucket: "bitbucket";
            cli: "cli";
            discord: "discord";
            gitcafe: "gitcafe";
            github: "github";
            linear: "linear";
            mcp: "mcp";
            sdk: "sdk";
            slack: "slack";
            system: "system";
            teams: "teams";
            web: "web";
        }>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
/**
 * Contract definition for messages.append.
 */
export declare const appendMessage: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    attachmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    threadId: z.ZodString;
    delivery: z.ZodOptional<z.ZodEnum<{
        queue: "queue";
        steer: "steer";
    }>>;
    message: z.ZodString;
    wait: z.ZodDefault<z.ZodBoolean>;
    timeoutSeconds: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>, z.ZodObject<{
    failureClass: z.ZodNullable<z.ZodEnum<{
        ambient_denied: "ambient_denied";
        billing_account_missing: "billing_account_missing";
        billing_admission_unavailable: "billing_admission_unavailable";
        cancelled: "cancelled";
        credit_balance_depleted: "credit_balance_depleted";
        credit_balance_missing: "credit_balance_missing";
        grpc_message_too_large: "grpc_message_too_large";
        permission: "permission";
        policy: "policy";
        provider: "provider";
        provider_rejected: "provider_rejected";
        rate_limit: "rate_limit";
        sandbox_concurrency: "sandbox_concurrency";
        sandbox_failed: "sandbox_failed";
        sandbox_missing: "sandbox_missing";
        subscription_blocked: "subscription_blocked";
        subscription_missing: "subscription_missing";
        timeout: "timeout";
        tool_failed: "tool_failed";
        unknown: "unknown";
        workflow_died: "workflow_died";
        workflow_start_failed: "workflow_start_failed";
    }>>;
    failureRetryable: z.ZodNullable<z.ZodBoolean>;
    completed: z.ZodBoolean;
    threadId: z.ZodString;
    runId: z.ZodString;
    messageId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        aborted: "aborted";
        completed: "completed";
        error: "error";
        processing: "processing";
        queued: "queued";
    }>;
    response: z.ZodNullable<z.ZodString>;
    delivery: z.ZodOptional<z.ZodObject<{
        mode: z.ZodEnum<{
            queue: "queue";
            started: "started";
            steer: "steer";
        }>;
        state: z.ZodEnum<{
            applied: "applied";
            cancelled: "cancelled";
            claimed: "claimed";
            completed: "completed";
            not_applied: "not_applied";
            pending: "pending";
            processing: "processing";
            queued: "queued";
        }>;
        targetRunId: z.ZodOptional<z.ZodString>;
        consumingRunId: z.ZodOptional<z.ZodString>;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
