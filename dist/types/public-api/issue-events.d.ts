import { z } from "zod";
/** The issue events, one per issue notification type they publish. */
export declare const ISSUE_EVENT_NAMES: readonly ["issue.created", "issue.updated", "issue.resolved", "issue.ignored", "issue.reopened"];
export declare const IssueEventNameSchema: z.ZodEnum<{
    "issue.created": "issue.created";
    "issue.ignored": "issue.ignored";
    "issue.reopened": "issue.reopened";
    "issue.resolved": "issue.resolved";
    "issue.updated": "issue.updated";
}>;
export type IssueEventName = z.infer<typeof IssueEventNameSchema>;
/**
 * The bounded issue summary an event carries, frozen when the notification
 * was taken in. Field names follow the public issue. It never carries the
 * agent prompt or the report: read details with `issues.get`.
 */
export declare const IssueEventDataSchema: z.ZodObject<{
    sourceEventId: z.ZodString;
    occurredAt: z.ZodString;
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
        name: z.ZodString;
        status: z.ZodEnum<{
            ignored: "ignored";
            open: "open";
            resolved: "resolved";
        }>;
        severity: z.ZodNullable<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>;
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        url: z.ZodString;
    }, z.core.$strip>;
    actor: z.ZodNullable<z.ZodObject<{
        type: z.ZodEnum<{
            agent: "agent";
            system: "system";
            user: "user";
        }>;
    }, z.core.$strip>>;
    note: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type IssueEventData = z.infer<typeof IssueEventDataSchema>;
export declare const IssueEventOccurrenceSchema: z.ZodObject<{
    eventId: z.ZodString;
    name: z.ZodEnum<{
        "issue.created": "issue.created";
        "issue.ignored": "issue.ignored";
        "issue.reopened": "issue.reopened";
        "issue.resolved": "issue.resolved";
        "issue.updated": "issue.updated";
    }>;
    timestamp: z.ZodString;
    data: z.ZodObject<{
        sourceEventId: z.ZodString;
        occurredAt: z.ZodString;
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
            name: z.ZodString;
            status: z.ZodEnum<{
                ignored: "ignored";
                open: "open";
                resolved: "resolved";
            }>;
            severity: z.ZodNullable<z.ZodEnum<{
                critical: "critical";
                high: "high";
                low: "low";
                medium: "medium";
            }>>;
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            url: z.ZodString;
        }, z.core.$strip>;
        actor: z.ZodNullable<z.ZodObject<{
            type: z.ZodEnum<{
                agent: "agent";
                system: "system";
                user: "user";
            }>;
        }, z.core.$strip>>;
        note: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type IssueEventOccurrence = z.infer<typeof IssueEventOccurrenceSchema>;
/** The most events one page returns. */
export declare const ISSUE_EVENTS_MAX_PAGE = 100;
export declare const ListIssueEventsInputSchema: z.ZodObject<{
    projectId: z.ZodString;
    eventName: z.ZodEnum<{
        "issue.created": "issue.created";
        "issue.ignored": "issue.ignored";
        "issue.reopened": "issue.reopened";
        "issue.resolved": "issue.resolved";
        "issue.updated": "issue.updated";
    }>;
    severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>>;
    componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>>;
    cursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxEvents: z.ZodOptional<z.ZodNumber>;
    maxAgeMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type ListIssueEventsInput = z.infer<typeof ListIssueEventsInputSchema>;
export declare const ListIssueEventsOutputSchema: z.ZodObject<{
    events: z.ZodArray<z.ZodObject<{
        eventId: z.ZodString;
        name: z.ZodEnum<{
            "issue.created": "issue.created";
            "issue.ignored": "issue.ignored";
            "issue.reopened": "issue.reopened";
            "issue.resolved": "issue.resolved";
            "issue.updated": "issue.updated";
        }>;
        timestamp: z.ZodString;
        data: z.ZodObject<{
            sourceEventId: z.ZodString;
            occurredAt: z.ZodString;
            issue: z.ZodObject<{
                id: z.ZodString;
                projectId: z.ZodString;
                name: z.ZodString;
                status: z.ZodEnum<{
                    ignored: "ignored";
                    open: "open";
                    resolved: "resolved";
                }>;
                severity: z.ZodNullable<z.ZodEnum<{
                    critical: "critical";
                    high: "high";
                    low: "low";
                    medium: "medium";
                }>>;
                types: z.ZodArray<z.ZodEnum<{
                    correctness: "correctness";
                    efficiency: "efficiency";
                    reliability: "reliability";
                    security: "security";
                }>>;
                componentId: z.ZodNullable<z.ZodString>;
                componentName: z.ZodNullable<z.ZodString>;
                url: z.ZodString;
            }, z.core.$strip>;
            actor: z.ZodNullable<z.ZodObject<{
                type: z.ZodEnum<{
                    agent: "agent";
                    system: "system";
                    user: "user";
                }>;
            }, z.core.$strip>>;
            note: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    cursor: z.ZodString;
    truncated: z.ZodBoolean;
    hasMore: z.ZodBoolean;
    nextPollMs: z.ZodNumber;
}, z.core.$strip>;
export type ListIssueEventsOutput = z.infer<typeof ListIssueEventsOutputSchema>;
export declare const listIssueEvents: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    eventName: z.ZodEnum<{
        "issue.created": "issue.created";
        "issue.ignored": "issue.ignored";
        "issue.reopened": "issue.reopened";
        "issue.resolved": "issue.resolved";
        "issue.updated": "issue.updated";
    }>;
    severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>>;
    componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>>;
    cursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxEvents: z.ZodOptional<z.ZodNumber>;
    maxAgeMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    events: z.ZodArray<z.ZodObject<{
        eventId: z.ZodString;
        name: z.ZodEnum<{
            "issue.created": "issue.created";
            "issue.ignored": "issue.ignored";
            "issue.reopened": "issue.reopened";
            "issue.resolved": "issue.resolved";
            "issue.updated": "issue.updated";
        }>;
        timestamp: z.ZodString;
        data: z.ZodObject<{
            sourceEventId: z.ZodString;
            occurredAt: z.ZodString;
            issue: z.ZodObject<{
                id: z.ZodString;
                projectId: z.ZodString;
                name: z.ZodString;
                status: z.ZodEnum<{
                    ignored: "ignored";
                    open: "open";
                    resolved: "resolved";
                }>;
                severity: z.ZodNullable<z.ZodEnum<{
                    critical: "critical";
                    high: "high";
                    low: "low";
                    medium: "medium";
                }>>;
                types: z.ZodArray<z.ZodEnum<{
                    correctness: "correctness";
                    efficiency: "efficiency";
                    reliability: "reliability";
                    security: "security";
                }>>;
                componentId: z.ZodNullable<z.ZodString>;
                componentName: z.ZodNullable<z.ZodString>;
                url: z.ZodString;
            }, z.core.$strip>;
            actor: z.ZodNullable<z.ZodObject<{
                type: z.ZodEnum<{
                    agent: "agent";
                    system: "system";
                    user: "user";
                }>;
            }, z.core.$strip>>;
            note: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    cursor: z.ZodString;
    truncated: z.ZodBoolean;
    hasMore: z.ZodBoolean;
    nextPollMs: z.ZodNumber;
}, z.core.$strip>, "api">;
/**
 * The Events wire profiles a subscription can be made under. Only the
 * ChatGPT / Vercel AI SDK compatibility profile exists: `webhook-id` equals
 * the event's `eventId`, no `gap` or `terminated` controls, `cursor: null`.
 */
export declare const ISSUE_EVENT_SUBSCRIPTION_PROFILES: readonly ["webhook-compat-2026-11"];
export declare const IssueEventSubscriptionProfileSchema: z.ZodEnum<{
    "webhook-compat-2026-11": "webhook-compat-2026-11";
}>;
export type IssueEventSubscriptionProfile = z.infer<typeof IssueEventSubscriptionProfileSchema>;
/** The filters a subscription narrows its project's events by. */
export declare const IssueEventFilterSchema: z.ZodObject<{
    severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>>;
    componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>>;
}, z.core.$strict>;
export type IssueEventFilter = z.infer<typeof IssueEventFilterSchema>;
/** The longest grant, and the default when a client asks for none or more. */
export declare const ISSUE_EVENT_SUBSCRIPTION_MAX_TTL_MS: number;
/** The shortest grant: a client refreshing more often than this is held to it. */
export declare const ISSUE_EVENT_SUBSCRIPTION_MIN_TTL_MS: number;
export declare const SubscribeIssueEventsInputSchema: z.ZodObject<{
    projectId: z.ZodString;
    eventName: z.ZodEnum<{
        "issue.created": "issue.created";
        "issue.ignored": "issue.ignored";
        "issue.reopened": "issue.reopened";
        "issue.resolved": "issue.resolved";
        "issue.updated": "issue.updated";
    }>;
    arguments: z.ZodDefault<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
    }, z.core.$strict>>;
    callbackUrl: z.ZodString;
    profile: z.ZodEnum<{
        "webhook-compat-2026-11": "webhook-compat-2026-11";
    }>;
    signingSecret: z.ZodString;
    ttlMs: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strict>;
export type SubscribeIssueEventsInput = z.infer<typeof SubscribeIssueEventsInputSchema>;
export declare const SubscribeIssueEventsOutputSchema: z.ZodObject<{
    id: z.ZodString;
    refreshBefore: z.ZodString;
    cursor: z.ZodNull;
    truncated: z.ZodBoolean;
}, z.core.$strip>;
export type SubscribeIssueEventsOutput = z.infer<typeof SubscribeIssueEventsOutputSchema>;
export declare const subscribeIssueEvents: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    eventName: z.ZodEnum<{
        "issue.created": "issue.created";
        "issue.ignored": "issue.ignored";
        "issue.reopened": "issue.reopened";
        "issue.resolved": "issue.resolved";
        "issue.updated": "issue.updated";
    }>;
    arguments: z.ZodDefault<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
    }, z.core.$strict>>;
    callbackUrl: z.ZodString;
    profile: z.ZodEnum<{
        "webhook-compat-2026-11": "webhook-compat-2026-11";
    }>;
    signingSecret: z.ZodString;
    ttlMs: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    refreshBefore: z.ZodString;
    cursor: z.ZodNull;
    truncated: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const UnsubscribeIssueEventsInputSchema: z.ZodObject<{
    projectId: z.ZodString;
    eventName: z.ZodEnum<{
        "issue.created": "issue.created";
        "issue.ignored": "issue.ignored";
        "issue.reopened": "issue.reopened";
        "issue.resolved": "issue.resolved";
        "issue.updated": "issue.updated";
    }>;
    arguments: z.ZodDefault<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
    }, z.core.$strict>>;
    callbackUrl: z.ZodString;
    forget: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type UnsubscribeIssueEventsInput = z.infer<typeof UnsubscribeIssueEventsInputSchema>;
export declare const UnsubscribeIssueEventsOutputSchema: z.ZodObject<{}, z.core.$strip>;
export declare const unsubscribeIssueEvents: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    eventName: z.ZodEnum<{
        "issue.created": "issue.created";
        "issue.ignored": "issue.ignored";
        "issue.reopened": "issue.reopened";
        "issue.resolved": "issue.resolved";
        "issue.updated": "issue.updated";
    }>;
    arguments: z.ZodDefault<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
    }, z.core.$strict>>;
    callbackUrl: z.ZodString;
    forget: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>, z.ZodObject<{}, z.core.$strip>, "api">;
export declare const GetIssueEventSubscriptionInputSchema: z.ZodObject<{
    projectId: z.ZodString;
    subscriptionId: z.ZodString;
}, z.core.$strict>;
export type GetIssueEventSubscriptionInput = z.infer<typeof GetIssueEventSubscriptionInputSchema>;
export declare const IssueEventSubscriptionDeliverySchema: z.ZodObject<{
    eventId: z.ZodString;
    state: z.ZodEnum<{
        delivered: "delivered";
        failed: "failed";
        pending: "pending";
        processing: "processing";
        suppressed: "suppressed";
        uncertain: "uncertain";
    }>;
    attempts: z.ZodNumber;
    httpStatus: z.ZodNullable<z.ZodNumber>;
    deliveredAt: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const GetIssueEventSubscriptionOutputSchema: z.ZodObject<{
    subscription: z.ZodObject<{
        id: z.ZodString;
        eventName: z.ZodEnum<{
            "issue.created": "issue.created";
            "issue.ignored": "issue.ignored";
            "issue.reopened": "issue.reopened";
            "issue.resolved": "issue.resolved";
            "issue.updated": "issue.updated";
        }>;
        profile: z.ZodEnum<{
            "webhook-compat-2026-11": "webhook-compat-2026-11";
        }>;
        active: z.ZodBoolean;
        refreshBefore: z.ZodString;
        endedReason: z.ZodNullable<z.ZodEnum<{
            expired: "expired";
            revoked: "revoked";
            unsubscribed: "unsubscribed";
        }>>;
    }, z.core.$strip>;
    deliveries: z.ZodArray<z.ZodObject<{
        eventId: z.ZodString;
        state: z.ZodEnum<{
            delivered: "delivered";
            failed: "failed";
            pending: "pending";
            processing: "processing";
            suppressed: "suppressed";
            uncertain: "uncertain";
        }>;
        attempts: z.ZodNumber;
        httpStatus: z.ZodNullable<z.ZodNumber>;
        deliveredAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GetIssueEventSubscriptionOutput = z.infer<typeof GetIssueEventSubscriptionOutputSchema>;
export declare const getIssueEventSubscription: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    subscriptionId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    subscription: z.ZodObject<{
        id: z.ZodString;
        eventName: z.ZodEnum<{
            "issue.created": "issue.created";
            "issue.ignored": "issue.ignored";
            "issue.reopened": "issue.reopened";
            "issue.resolved": "issue.resolved";
            "issue.updated": "issue.updated";
        }>;
        profile: z.ZodEnum<{
            "webhook-compat-2026-11": "webhook-compat-2026-11";
        }>;
        active: z.ZodBoolean;
        refreshBefore: z.ZodString;
        endedReason: z.ZodNullable<z.ZodEnum<{
            expired: "expired";
            revoked: "revoked";
            unsubscribed: "unsubscribed";
        }>>;
    }, z.core.$strip>;
    deliveries: z.ZodArray<z.ZodObject<{
        eventId: z.ZodString;
        state: z.ZodEnum<{
            delivered: "delivered";
            failed: "failed";
            pending: "pending";
            processing: "processing";
            suppressed: "suppressed";
            uncertain: "uncertain";
        }>;
        attempts: z.ZodNumber;
        httpStatus: z.ZodNullable<z.ZodNumber>;
        deliveredAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
