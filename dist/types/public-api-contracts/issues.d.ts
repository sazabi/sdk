import { z } from "zod";
export declare const IssueSchema: z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodString;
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
    types: z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>;
    categories: z.ZodArray<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>;
    componentId: z.ZodNullable<z.ZodString>;
    componentName: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    resolvedAt: z.ZodNullable<z.ZodString>;
    mutedAt: z.ZodNullable<z.ZodString>;
    muteHitCount: z.ZodNumber;
    lastActivityAt: z.ZodNullable<z.ZodString>;
    lastDeliveredAt: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
    redacted: z.ZodBoolean;
}, z.core.$strip>;
export type Issue = z.infer<typeof IssueSchema>;
export declare const IssueSlackChannelSchema: z.ZodObject<{
    channelId: z.ZodNullable<z.ZodString>;
    channelName: z.ZodNullable<z.ZodString>;
    threadTs: z.ZodNullable<z.ZodString>;
    permalink: z.ZodNullable<z.ZodString>;
    workspaceName: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
/**
 * The other apps an issue was delivered to, one list per app beside
 * `slackChannels`. Each entry names what was opened there and links to it;
 * a list is empty when the issue was not delivered to that app.
 */
export declare const IssueMicrosoftTeamsChannelSchema: z.ZodObject<{
    channelName: z.ZodNullable<z.ZodString>;
    permalink: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type IssueMicrosoftTeamsChannel = z.infer<typeof IssueMicrosoftTeamsChannelSchema>;
export declare const IssueRootlyAlertSchema: z.ZodObject<{
    shortId: z.ZodNullable<z.ZodString>;
    url: z.ZodString;
}, z.core.$strip>;
export type IssueRootlyAlert = z.infer<typeof IssueRootlyAlertSchema>;
export declare const IssueIncidentIoAlertSchema: z.ZodObject<{
    alertId: z.ZodNullable<z.ZodString>;
    url: z.ZodString;
}, z.core.$strip>;
export type IssueIncidentIoAlert = z.infer<typeof IssueIncidentIoAlertSchema>;
export declare const IssuePagerDutyIncidentSchema: z.ZodObject<{
    incidentNumber: z.ZodNullable<z.ZodString>;
    url: z.ZodString;
}, z.core.$strip>;
export type IssuePagerDutyIncident = z.infer<typeof IssuePagerDutyIncidentSchema>;
export declare const IssueTaskLinkSchema: z.ZodObject<{
    provider: z.ZodEnum<{
        github: "github";
        jira: "jira";
        linear: "linear";
    }>;
    identifier: z.ZodString;
    url: z.ZodString;
}, z.core.$strip>;
export declare const IssuePullRequestSchema: z.ZodObject<{
    id: z.ZodString;
    number: z.ZodNumber;
    repositoryFullName: z.ZodString;
    title: z.ZodNullable<z.ZodString>;
    url: z.ZodNullable<z.ZodString>;
    status: z.ZodNullable<z.ZodEnum<{
        closed: "closed";
        merged: "merged";
        open: "open";
    }>>;
    reviewState: z.ZodNullable<z.ZodEnum<{
        approved: "approved";
        changes_requested: "changes_requested";
        review_required: "review_required";
    }>>;
    checksState: z.ZodNullable<z.ZodEnum<{
        failing: "failing";
        passing: "passing";
        pending: "pending";
    }>>;
    relation: z.ZodEnum<{
        caused_by: "caused_by";
        fixes: "fixes";
    }>;
    source: z.ZodEnum<{
        linked: "linked";
        sazabi: "sazabi";
    }>;
}, z.core.$strip>;
export type IssuePullRequest = z.infer<typeof IssuePullRequestSchema>;
export declare const IssueFixSchema: z.ZodObject<{
    id: z.ZodString;
    requestedAt: z.ZodString;
    requestedBy: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    source: z.ZodEnum<{
        "auto-fix": "auto-fix";
        dashboard: "dashboard";
        "public-api": "public-api";
        slack: "slack";
    }>;
    agent: z.ZodEnum<{
        capy: "capy";
        claude: "claude";
        codex: "codex";
        cursor: "cursor";
        devin: "devin";
        hoplite: "hoplite";
        replicas: "replicas";
        sazabi: "sazabi";
        tembo: "tembo";
        warp: "warp";
    }>;
    dispatchId: z.ZodNullable<z.ZodString>;
    stoppedBy: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    status: z.ZodEnum<{
        cancelled: "cancelled";
        failed: "failed";
        no_pr: "no_pr";
        paused: "paused";
        pr_closed: "pr_closed";
        pr_merged: "pr_merged";
        pr_open: "pr_open";
        queued: "queued";
        running: "running";
        waiting: "waiting";
    }>;
    pullRequests: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        number: z.ZodNumber;
        repositoryFullName: z.ZodString;
        url: z.ZodNullable<z.ZodString>;
        status: z.ZodNullable<z.ZodEnum<{
            closed: "closed";
            merged: "merged";
            open: "open";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type IssueFix = z.infer<typeof IssueFixSchema>;
/** One entry of an issue's content after its report (`issues.get` `updates`). */
export declare const IssueUpdateSchema: z.ZodObject<{
    eventId: z.ZodString;
    eventType: z.ZodEnum<{
        fix_requested: "fix_requested";
        ignored: "ignored";
        muted: "muted";
        rejected: "rejected";
        resolved: "resolved";
        unmuted: "unmuted";
        updated: "updated";
    }>;
    kind: z.ZodEnum<{
        attached_report: "attached_report";
        investigation_report: "investigation_report";
        update: "update";
    }>;
    actorType: z.ZodEnum<{
        agent: "agent";
        system: "system";
        user: "user";
    }>;
    note: z.ZodNullable<z.ZodString>;
    content: z.ZodNullable<z.ZodString>;
    threadId: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
}, z.core.$strip>;
export type IssueUpdate = z.infer<typeof IssueUpdateSchema>;
export declare const IssueDetailSchema: z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodString;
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
    types: z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>;
    categories: z.ZodArray<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>;
    componentId: z.ZodNullable<z.ZodString>;
    componentName: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    resolvedAt: z.ZodNullable<z.ZodString>;
    mutedAt: z.ZodNullable<z.ZodString>;
    muteHitCount: z.ZodNumber;
    lastActivityAt: z.ZodNullable<z.ZodString>;
    lastDeliveredAt: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
    redacted: z.ZodBoolean;
    origin: z.ZodOptional<z.ZodObject<{
        signalId: z.ZodString;
        sensorId: z.ZodNullable<z.ZodString>;
        sensorName: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    issueThreadId: z.ZodNullable<z.ZodString>;
    threadId: z.ZodNullable<z.ZodString>;
    report: z.ZodNullable<z.ZodString>;
    updates: z.ZodArray<z.ZodObject<{
        eventId: z.ZodString;
        eventType: z.ZodEnum<{
            fix_requested: "fix_requested";
            ignored: "ignored";
            muted: "muted";
            rejected: "rejected";
            resolved: "resolved";
            unmuted: "unmuted";
            updated: "updated";
        }>;
        kind: z.ZodEnum<{
            attached_report: "attached_report";
            investigation_report: "investigation_report";
            update: "update";
        }>;
        actorType: z.ZodEnum<{
            agent: "agent";
            system: "system";
            user: "user";
        }>;
        note: z.ZodNullable<z.ZodString>;
        content: z.ZodNullable<z.ZodString>;
        threadId: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
    updatesCursor: z.ZodNullable<z.ZodString>;
    investigationThreadIds: z.ZodArray<z.ZodString>;
    slackChannels: z.ZodArray<z.ZodObject<{
        channelId: z.ZodNullable<z.ZodString>;
        channelName: z.ZodNullable<z.ZodString>;
        threadTs: z.ZodNullable<z.ZodString>;
        permalink: z.ZodNullable<z.ZodString>;
        workspaceName: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    microsoftTeamsChannels: z.ZodArray<z.ZodObject<{
        channelName: z.ZodNullable<z.ZodString>;
        permalink: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    rootlyAlerts: z.ZodArray<z.ZodObject<{
        shortId: z.ZodNullable<z.ZodString>;
        url: z.ZodString;
    }, z.core.$strip>>;
    incidentIoAlerts: z.ZodArray<z.ZodObject<{
        alertId: z.ZodNullable<z.ZodString>;
        url: z.ZodString;
    }, z.core.$strip>>;
    pagerDutyIncidents: z.ZodArray<z.ZodObject<{
        incidentNumber: z.ZodNullable<z.ZodString>;
        url: z.ZodString;
    }, z.core.$strip>>;
    taskLinks: z.ZodArray<z.ZodObject<{
        provider: z.ZodEnum<{
            github: "github";
            jira: "jira";
            linear: "linear";
        }>;
        identifier: z.ZodString;
        url: z.ZodString;
    }, z.core.$strip>>;
    pullRequests: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        number: z.ZodNumber;
        repositoryFullName: z.ZodString;
        title: z.ZodNullable<z.ZodString>;
        url: z.ZodNullable<z.ZodString>;
        status: z.ZodNullable<z.ZodEnum<{
            closed: "closed";
            merged: "merged";
            open: "open";
        }>>;
        reviewState: z.ZodNullable<z.ZodEnum<{
            approved: "approved";
            changes_requested: "changes_requested";
            review_required: "review_required";
        }>>;
        checksState: z.ZodNullable<z.ZodEnum<{
            failing: "failing";
            passing: "passing";
            pending: "pending";
        }>>;
        relation: z.ZodEnum<{
            caused_by: "caused_by";
            fixes: "fixes";
        }>;
        source: z.ZodEnum<{
            linked: "linked";
            sazabi: "sazabi";
        }>;
    }, z.core.$strip>>;
    fixes: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        requestedAt: z.ZodString;
        requestedBy: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        source: z.ZodEnum<{
            "auto-fix": "auto-fix";
            dashboard: "dashboard";
            "public-api": "public-api";
            slack: "slack";
        }>;
        agent: z.ZodEnum<{
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            hoplite: "hoplite";
            replicas: "replicas";
            sazabi: "sazabi";
            tembo: "tembo";
            warp: "warp";
        }>;
        dispatchId: z.ZodNullable<z.ZodString>;
        stoppedBy: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        status: z.ZodEnum<{
            cancelled: "cancelled";
            failed: "failed";
            no_pr: "no_pr";
            paused: "paused";
            pr_closed: "pr_closed";
            pr_merged: "pr_merged";
            pr_open: "pr_open";
            queued: "queued";
            running: "running";
            waiting: "waiting";
        }>;
        pullRequests: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            number: z.ZodNumber;
            repositoryFullName: z.ZodString;
            url: z.ZodNullable<z.ZodString>;
            status: z.ZodNullable<z.ZodEnum<{
                closed: "closed";
                merged: "merged";
                open: "open";
            }>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    fixAgents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        provider: z.ZodEnum<{
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            hoplite: "hoplite";
            replicas: "replicas";
            tembo: "tembo";
            warp: "warp";
        }>;
        displayName: z.ZodString;
    }, z.core.$strip>>>;
    fixAgentsNeedingAttention: z.ZodOptional<z.ZodArray<z.ZodObject<{
        connectionId: z.ZodString;
        provider: z.ZodEnum<{
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            hoplite: "hoplite";
            replicas: "replicas";
            tembo: "tembo";
            warp: "warp";
        }>;
        displayName: z.ZodString;
        reason: z.ZodOptional<z.ZodEnum<{
            needs_attention: "needs_attention";
            needs_owner: "needs_owner";
        }>>;
    }, z.core.$strip>>>;
    fixRepositories: z.ZodOptional<z.ZodArray<z.ZodObject<{
        fullName: z.ZodString;
        url: z.ZodString;
        baseBranch: z.ZodString;
    }, z.core.$strip>>>;
    fixRepository: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        fullName: z.ZodString;
        url: z.ZodString;
        baseBranch: z.ZodString;
    }, z.core.$strip>>>;
    fixAgentDefault: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        connectionId: z.ZodString;
        provider: z.ZodEnum<{
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            hoplite: "hoplite";
            replicas: "replicas";
            tembo: "tembo";
            warp: "warp";
        }>;
        displayName: z.ZodString;
        environment: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    hasUnread: z.ZodNullable<z.ZodBoolean>;
}, z.core.$strip>;
export type IssueDetail = z.infer<typeof IssueDetailSchema>;
/**
 * One entry of an issue's activity, oldest first: who did what and when,
 * with the note and the document the entry carries. The `created` entry's
 * document is the issue's report.
 */
export declare const IssueEventSchema: z.ZodObject<{
    id: z.ZodString;
    eventType: z.ZodEnum<{
        created: "created";
        fix_requested: "fix_requested";
        ignored: "ignored";
        muted: "muted";
        rejected: "rejected";
        resolved: "resolved";
        unmuted: "unmuted";
        updated: "updated";
    }>;
    actorType: z.ZodEnum<{
        agent: "agent";
        system: "system";
        user: "user";
    }>;
    actorName: z.ZodNullable<z.ZodString>;
    note: z.ZodNullable<z.ZodString>;
    metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    mdxSource: z.ZodNullable<z.ZodString>;
    mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
    mdxDocument: z.ZodNullable<z.ZodObject<{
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
    ref: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodString;
}, z.core.$strip>;
export type IssueEvent = z.infer<typeof IssueEventSchema>;
export declare const ListIssueHistoryInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type ListIssueHistoryInput = z.infer<typeof ListIssueHistoryInputSchema>;
export declare const ListIssueHistoryOutputSchema: z.ZodObject<{
    events: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        eventType: z.ZodEnum<{
            created: "created";
            fix_requested: "fix_requested";
            ignored: "ignored";
            muted: "muted";
            rejected: "rejected";
            resolved: "resolved";
            unmuted: "unmuted";
            updated: "updated";
        }>;
        actorType: z.ZodEnum<{
            agent: "agent";
            system: "system";
            user: "user";
        }>;
        actorName: z.ZodNullable<z.ZodString>;
        note: z.ZodNullable<z.ZodString>;
        metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        mdxSource: z.ZodNullable<z.ZodString>;
        mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
        mdxDocument: z.ZodNullable<z.ZodObject<{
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
        ref: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListIssueHistoryOutput = z.infer<typeof ListIssueHistoryOutputSchema>;
export declare const RequestIssueFixInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    agent: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
        provider: z.ZodLiteral<"sazabi">;
        repositoryUrl: z.ZodOptional<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        provider: z.ZodEnum<{
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            hoplite: "hoplite";
            replicas: "replicas";
            tembo: "tembo";
            warp: "warp";
        }>;
        connectionId: z.ZodOptional<z.ZodString>;
        repositoryUrl: z.ZodOptional<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodString>;
        environmentId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>]>>;
    clientRequestId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type RequestIssueFixInput = z.infer<typeof RequestIssueFixInputSchema>;
export declare const RequestIssueFixOutputSchema: z.ZodObject<{
    issueId: z.ZodString;
    projectId: z.ZodString;
    issueThreadId: z.ZodString;
    dispatchId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type RequestIssueFixOutput = z.infer<typeof RequestIssueFixOutputSchema>;
export declare const MarkIssueReadInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type MarkIssueReadInput = z.infer<typeof MarkIssueReadInputSchema>;
export declare const MarkIssueUnreadInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type MarkIssueUnreadInput = z.infer<typeof MarkIssueUnreadInputSchema>;
/** The calling user's read cursor on the issue after the change. */
export declare const IssueReadStateOutputSchema: z.ZodObject<{
    issueId: z.ZodString;
    lastReadAt: z.ZodString;
}, z.core.$strip>;
export type IssueReadStateOutput = z.infer<typeof IssueReadStateOutputSchema>;
export declare const IssueSearchItemSchema: z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodString;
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
    types: z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>;
    categories: z.ZodArray<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>;
    componentId: z.ZodNullable<z.ZodString>;
    componentName: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    resolvedAt: z.ZodNullable<z.ZodString>;
    mutedAt: z.ZodNullable<z.ZodString>;
    muteHitCount: z.ZodNumber;
    lastActivityAt: z.ZodNullable<z.ZodString>;
    lastDeliveredAt: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
    redacted: z.ZodBoolean;
    delivery: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, z.core.$strip>;
export type IssueSearchItem = z.infer<typeof IssueSearchItemSchema>;
export declare const CreateIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
    created: z.ZodBoolean;
    message: z.ZodString;
    duplicateIssueId: z.ZodOptional<z.ZodString>;
    reopened: z.ZodOptional<z.ZodBoolean>;
    possibleDuplicateOfIssueId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreateIssueOutput = z.infer<typeof CreateIssueOutputSchema>;
export declare const IssueListSortSchema: z.ZodEnum<{
    newest: "newest";
    oldest: "oldest";
    severity: "severity";
}>;
export declare const ListIssuesInputSchema: z.ZodObject<{
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    status: z.ZodOptional<z.ZodEnum<{
        ignored: "ignored";
        open: "open";
        resolved: "resolved";
    }>>;
    severity: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>;
    type: z.ZodOptional<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>;
    category: z.ZodOptional<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>;
    componentId: z.ZodOptional<z.ZodString>;
    causedByPullRequestUrl: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
    sort: z.ZodOptional<z.ZodEnum<{
        newest: "newest";
        oldest: "oldest";
        severity: "severity";
    }>>;
    cursor: z.ZodOptional<z.ZodString>;
    createdAfter: z.ZodOptional<z.ZodString>;
    createdBefore: z.ZodOptional<z.ZodString>;
    eventOccurredFrom: z.ZodOptional<z.ZodString>;
    eventOccurredTo: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ListIssuesInput = z.infer<typeof ListIssuesInputSchema>;
export declare const ListIssuesOutputSchema: z.ZodObject<{
    issues: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ListIssuesOutput = z.infer<typeof ListIssuesOutputSchema>;
export declare const SearchIssuesInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    cursor: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<{
        ignored: "ignored";
        open: "open";
        resolved: "resolved";
    }>>;
    severity: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>;
    type: z.ZodOptional<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>;
    category: z.ZodOptional<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>;
    componentId: z.ZodOptional<z.ZodString>;
    causedByPullRequestUrl: z.ZodOptional<z.ZodString>;
    query: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    includeDeliveryMetadata: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>;
export type SearchIssuesInput = z.infer<typeof SearchIssuesInputSchema>;
export declare const SearchIssuesOutputSchema: z.ZodObject<{
    issues: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
        delivery: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type SearchIssuesOutput = z.infer<typeof SearchIssuesOutputSchema>;
export declare const GetIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    updatesCursor: z.ZodOptional<z.ZodString>;
    updatesLimit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type GetIssueInput = z.infer<typeof GetIssueInputSchema>;
export declare const GetIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
        origin: z.ZodOptional<z.ZodObject<{
            signalId: z.ZodString;
            sensorId: z.ZodNullable<z.ZodString>;
            sensorName: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        issueThreadId: z.ZodNullable<z.ZodString>;
        threadId: z.ZodNullable<z.ZodString>;
        report: z.ZodNullable<z.ZodString>;
        updates: z.ZodArray<z.ZodObject<{
            eventId: z.ZodString;
            eventType: z.ZodEnum<{
                fix_requested: "fix_requested";
                ignored: "ignored";
                muted: "muted";
                rejected: "rejected";
                resolved: "resolved";
                unmuted: "unmuted";
                updated: "updated";
            }>;
            kind: z.ZodEnum<{
                attached_report: "attached_report";
                investigation_report: "investigation_report";
                update: "update";
            }>;
            actorType: z.ZodEnum<{
                agent: "agent";
                system: "system";
                user: "user";
            }>;
            note: z.ZodNullable<z.ZodString>;
            content: z.ZodNullable<z.ZodString>;
            threadId: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
        }, z.core.$strip>>;
        updatesCursor: z.ZodNullable<z.ZodString>;
        investigationThreadIds: z.ZodArray<z.ZodString>;
        slackChannels: z.ZodArray<z.ZodObject<{
            channelId: z.ZodNullable<z.ZodString>;
            channelName: z.ZodNullable<z.ZodString>;
            threadTs: z.ZodNullable<z.ZodString>;
            permalink: z.ZodNullable<z.ZodString>;
            workspaceName: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        microsoftTeamsChannels: z.ZodArray<z.ZodObject<{
            channelName: z.ZodNullable<z.ZodString>;
            permalink: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        rootlyAlerts: z.ZodArray<z.ZodObject<{
            shortId: z.ZodNullable<z.ZodString>;
            url: z.ZodString;
        }, z.core.$strip>>;
        incidentIoAlerts: z.ZodArray<z.ZodObject<{
            alertId: z.ZodNullable<z.ZodString>;
            url: z.ZodString;
        }, z.core.$strip>>;
        pagerDutyIncidents: z.ZodArray<z.ZodObject<{
            incidentNumber: z.ZodNullable<z.ZodString>;
            url: z.ZodString;
        }, z.core.$strip>>;
        taskLinks: z.ZodArray<z.ZodObject<{
            provider: z.ZodEnum<{
                github: "github";
                jira: "jira";
                linear: "linear";
            }>;
            identifier: z.ZodString;
            url: z.ZodString;
        }, z.core.$strip>>;
        pullRequests: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            number: z.ZodNumber;
            repositoryFullName: z.ZodString;
            title: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodString>;
            status: z.ZodNullable<z.ZodEnum<{
                closed: "closed";
                merged: "merged";
                open: "open";
            }>>;
            reviewState: z.ZodNullable<z.ZodEnum<{
                approved: "approved";
                changes_requested: "changes_requested";
                review_required: "review_required";
            }>>;
            checksState: z.ZodNullable<z.ZodEnum<{
                failing: "failing";
                passing: "passing";
                pending: "pending";
            }>>;
            relation: z.ZodEnum<{
                caused_by: "caused_by";
                fixes: "fixes";
            }>;
            source: z.ZodEnum<{
                linked: "linked";
                sazabi: "sazabi";
            }>;
        }, z.core.$strip>>;
        fixes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            requestedAt: z.ZodString;
            requestedBy: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            source: z.ZodEnum<{
                "auto-fix": "auto-fix";
                dashboard: "dashboard";
                "public-api": "public-api";
                slack: "slack";
            }>;
            agent: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                sazabi: "sazabi";
                tembo: "tembo";
                warp: "warp";
            }>;
            dispatchId: z.ZodNullable<z.ZodString>;
            stoppedBy: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            status: z.ZodEnum<{
                cancelled: "cancelled";
                failed: "failed";
                no_pr: "no_pr";
                paused: "paused";
                pr_closed: "pr_closed";
                pr_merged: "pr_merged";
                pr_open: "pr_open";
                queued: "queued";
                running: "running";
                waiting: "waiting";
            }>;
            pullRequests: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                number: z.ZodNumber;
                repositoryFullName: z.ZodString;
                url: z.ZodNullable<z.ZodString>;
                status: z.ZodNullable<z.ZodEnum<{
                    closed: "closed";
                    merged: "merged";
                    open: "open";
                }>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        fixAgents: z.ZodOptional<z.ZodArray<z.ZodObject<{
            connectionId: z.ZodString;
            provider: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                tembo: "tembo";
                warp: "warp";
            }>;
            displayName: z.ZodString;
        }, z.core.$strip>>>;
        fixAgentsNeedingAttention: z.ZodOptional<z.ZodArray<z.ZodObject<{
            connectionId: z.ZodString;
            provider: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                tembo: "tembo";
                warp: "warp";
            }>;
            displayName: z.ZodString;
            reason: z.ZodOptional<z.ZodEnum<{
                needs_attention: "needs_attention";
                needs_owner: "needs_owner";
            }>>;
        }, z.core.$strip>>>;
        fixRepositories: z.ZodOptional<z.ZodArray<z.ZodObject<{
            fullName: z.ZodString;
            url: z.ZodString;
            baseBranch: z.ZodString;
        }, z.core.$strip>>>;
        fixRepository: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            fullName: z.ZodString;
            url: z.ZodString;
            baseBranch: z.ZodString;
        }, z.core.$strip>>>;
        fixAgentDefault: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            connectionId: z.ZodString;
            provider: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                tembo: "tembo";
                warp: "warp";
            }>;
            displayName: z.ZodString;
            environment: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        hasUnread: z.ZodNullable<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetIssueOutput = z.infer<typeof GetIssueOutputSchema>;
export declare const GetIssueAgentPromptInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type GetIssueAgentPromptInput = z.infer<typeof GetIssueAgentPromptInputSchema>;
export declare const GetIssueAgentPromptOutputSchema: z.ZodObject<{
    prompt: z.ZodString;
    version: z.ZodNumber;
}, z.core.$strip>;
export type GetIssueAgentPromptOutput = z.infer<typeof GetIssueAgentPromptOutputSchema>;
export declare const LinkIssuePullRequestInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    url: z.ZodString;
    relation: z.ZodDefault<z.ZodEnum<{
        caused_by: "caused_by";
        fixes: "fixes";
    }>>;
}, z.core.$strip>;
export type LinkIssuePullRequestInput = z.infer<typeof LinkIssuePullRequestInputSchema>;
export declare const LinkIssuePullRequestOutputSchema: z.ZodObject<{
    pullRequest: z.ZodObject<{
        id: z.ZodString;
        number: z.ZodNumber;
        repositoryFullName: z.ZodString;
        title: z.ZodNullable<z.ZodString>;
        url: z.ZodNullable<z.ZodString>;
        status: z.ZodNullable<z.ZodEnum<{
            closed: "closed";
            merged: "merged";
            open: "open";
        }>>;
        reviewState: z.ZodNullable<z.ZodEnum<{
            approved: "approved";
            changes_requested: "changes_requested";
            review_required: "review_required";
        }>>;
        checksState: z.ZodNullable<z.ZodEnum<{
            failing: "failing";
            passing: "passing";
            pending: "pending";
        }>>;
        relation: z.ZodEnum<{
            caused_by: "caused_by";
            fixes: "fixes";
        }>;
        source: z.ZodEnum<{
            linked: "linked";
            sazabi: "sazabi";
        }>;
    }, z.core.$strip>;
    created: z.ZodBoolean;
}, z.core.$strip>;
export type LinkIssuePullRequestOutput = z.infer<typeof LinkIssuePullRequestOutputSchema>;
export declare const LinkIssueTaskInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    task: z.ZodString;
}, z.core.$strip>;
export type LinkIssueTaskInput = z.infer<typeof LinkIssueTaskInputSchema>;
export declare const LinkIssueTaskOutputSchema: z.ZodObject<{
    taskLink: z.ZodObject<{
        provider: z.ZodEnum<{
            github: "github";
            jira: "jira";
            linear: "linear";
        }>;
        identifier: z.ZodString;
        url: z.ZodString;
    }, z.core.$strip>;
    created: z.ZodBoolean;
}, z.core.$strip>;
export type LinkIssueTaskOutput = z.infer<typeof LinkIssueTaskOutputSchema>;
export declare const CreateIssueTaskInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type CreateIssueTaskInput = z.infer<typeof CreateIssueTaskInputSchema>;
export declare const CreateIssueTaskOutputSchema: z.ZodObject<{
    taskLink: z.ZodObject<{
        provider: z.ZodEnum<{
            github: "github";
            jira: "jira";
            linear: "linear";
        }>;
        identifier: z.ZodString;
        url: z.ZodString;
    }, z.core.$strip>;
    created: z.ZodBoolean;
}, z.core.$strip>;
export type CreateIssueTaskOutput = z.infer<typeof CreateIssueTaskOutputSchema>;
export declare const UnlinkIssuePullRequestInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    url: z.ZodString;
    relation: z.ZodEnum<{
        caused_by: "caused_by";
        fixes: "fixes";
    }>;
}, z.core.$strip>;
export type UnlinkIssuePullRequestInput = z.infer<typeof UnlinkIssuePullRequestInputSchema>;
export declare const UnlinkIssuePullRequestOutputSchema: z.ZodObject<{
    removed: z.ZodBoolean;
}, z.core.$strip>;
export type UnlinkIssuePullRequestOutput = z.infer<typeof UnlinkIssuePullRequestOutputSchema>;
export declare const IssueRejectionReasonSchema: z.ZodEnum<{
    duplicate: "duplicate";
    incorrect_details: "incorrect_details";
    not_real: "not_real";
    something_else: "something_else";
}>;
export type IssueRejectionReason = z.infer<typeof IssueRejectionReasonSchema>;
export declare const IssueRejectionAdjustmentSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    status: z.ZodLiteral<"pending">;
    rejectionId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodLiteral<"applied">;
    rejectionId: z.ZodString;
    originalBillingEventId: z.ZodString;
    correctionBillingEventId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodLiteral<"not_needed">;
    rejectionId: z.ZodString;
    originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>], "status">;
export declare const IssueRejectionReceiptSchema: z.ZodObject<{
    id: z.ZodString;
    issueId: z.ZodString;
    billingCycleId: z.ZodString;
    actorUserId: z.ZodString;
    reason: z.ZodEnum<{
        duplicate: "duplicate";
        incorrect_details: "incorrect_details";
        not_real: "not_real";
        something_else: "something_else";
    }>;
    acceptedAt: z.ZodString;
    deadlineAt: z.ZodString;
    adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
        status: z.ZodLiteral<"pending">;
        rejectionId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<"applied">;
        rejectionId: z.ZodString;
        originalBillingEventId: z.ZodString;
        correctionBillingEventId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<"not_needed">;
        rejectionId: z.ZodString;
        originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>], "status">;
}, z.core.$strip>;
export type IssueRejectionReceipt = z.infer<typeof IssueRejectionReceiptSchema>;
export declare const IssueRejectionContextSchema: z.ZodObject<{
    issueId: z.ZodString;
    rejection: z.ZodOptional<z.ZodObject<{
        rejectedAt: z.ZodNullable<z.ZodString>;
        actorName: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    reasonChoices: z.ZodArray<z.ZodEnum<{
        duplicate: "duplicate";
        incorrect_details: "incorrect_details";
        not_real: "not_real";
        something_else: "something_else";
    }>>;
    cycleLabel: z.ZodOptional<z.ZodString>;
    eligible: z.ZodBoolean;
    reason: z.ZodOptional<z.ZodEnum<{
        already_invoiced: "already_invoiced";
        already_rejected: "already_rejected";
        configuration_unavailable: "configuration_unavailable";
        expired: "expired";
        invalid_issue_state: "invalid_issue_state";
        issue_deleted: "issue_deleted";
        issue_not_found: "issue_not_found";
        quota_exhausted: "quota_exhausted";
    }>>;
    billingCycleId: z.ZodOptional<z.ZodString>;
    cycleStartsAt: z.ZodOptional<z.ZodString>;
    cycleEndsAt: z.ZodOptional<z.ZodString>;
    deadlineAt: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodNumber>;
    used: z.ZodOptional<z.ZodNumber>;
    remaining: z.ZodOptional<z.ZodNumber>;
    billingEffect: z.ZodOptional<z.ZodObject<{
        kind: z.ZodLiteral<"issue_usage_unit_correction">;
        currency: z.ZodString;
        unitPrice: z.ZodString;
    }, z.core.$strip>>;
    receipt: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        issueId: z.ZodString;
        billingCycleId: z.ZodString;
        actorUserId: z.ZodString;
        reason: z.ZodEnum<{
            duplicate: "duplicate";
            incorrect_details: "incorrect_details";
            not_real: "not_real";
            something_else: "something_else";
        }>;
        acceptedAt: z.ZodString;
        deadlineAt: z.ZodString;
        adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
            status: z.ZodLiteral<"pending">;
            rejectionId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            status: z.ZodLiteral<"applied">;
            rejectionId: z.ZodString;
            originalBillingEventId: z.ZodString;
            correctionBillingEventId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            status: z.ZodLiteral<"not_needed">;
            rejectionId: z.ZodString;
            originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>], "status">;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type IssueRejectionContext = z.infer<typeof IssueRejectionContextSchema>;
export declare const GetIssueRejectionContextInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type GetIssueRejectionContextInput = z.infer<typeof GetIssueRejectionContextInputSchema>;
export declare const GetIssueRejectionContextOutputSchema: z.ZodObject<{
    context: z.ZodObject<{
        issueId: z.ZodString;
        rejection: z.ZodOptional<z.ZodObject<{
            rejectedAt: z.ZodNullable<z.ZodString>;
            actorName: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        reasonChoices: z.ZodArray<z.ZodEnum<{
            duplicate: "duplicate";
            incorrect_details: "incorrect_details";
            not_real: "not_real";
            something_else: "something_else";
        }>>;
        cycleLabel: z.ZodOptional<z.ZodString>;
        eligible: z.ZodBoolean;
        reason: z.ZodOptional<z.ZodEnum<{
            already_invoiced: "already_invoiced";
            already_rejected: "already_rejected";
            configuration_unavailable: "configuration_unavailable";
            expired: "expired";
            invalid_issue_state: "invalid_issue_state";
            issue_deleted: "issue_deleted";
            issue_not_found: "issue_not_found";
            quota_exhausted: "quota_exhausted";
        }>>;
        billingCycleId: z.ZodOptional<z.ZodString>;
        cycleStartsAt: z.ZodOptional<z.ZodString>;
        cycleEndsAt: z.ZodOptional<z.ZodString>;
        deadlineAt: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodNumber>;
        used: z.ZodOptional<z.ZodNumber>;
        remaining: z.ZodOptional<z.ZodNumber>;
        billingEffect: z.ZodOptional<z.ZodObject<{
            kind: z.ZodLiteral<"issue_usage_unit_correction">;
            currency: z.ZodString;
            unitPrice: z.ZodString;
        }, z.core.$strip>>;
        receipt: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            issueId: z.ZodString;
            billingCycleId: z.ZodString;
            actorUserId: z.ZodString;
            reason: z.ZodEnum<{
                duplicate: "duplicate";
                incorrect_details: "incorrect_details";
                not_real: "not_real";
                something_else: "something_else";
            }>;
            acceptedAt: z.ZodString;
            deadlineAt: z.ZodString;
            adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
                status: z.ZodLiteral<"pending">;
                rejectionId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                status: z.ZodLiteral<"applied">;
                rejectionId: z.ZodString;
                originalBillingEventId: z.ZodString;
                correctionBillingEventId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                status: z.ZodLiteral<"not_needed">;
                rejectionId: z.ZodString;
                originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>], "status">;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetIssueRejectionContextOutput = z.infer<typeof GetIssueRejectionContextOutputSchema>;
export declare const RejectIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    reason: z.ZodEnum<{
        duplicate: "duplicate";
        incorrect_details: "incorrect_details";
        not_real: "not_real";
        something_else: "something_else";
    }>;
}, z.core.$strip>;
export type RejectIssueInput = z.infer<typeof RejectIssueInputSchema>;
export declare const RejectIssueOutputSchema: z.ZodObject<{
    replay: z.ZodBoolean;
    receipt: z.ZodObject<{
        id: z.ZodString;
        issueId: z.ZodString;
        billingCycleId: z.ZodString;
        actorUserId: z.ZodString;
        reason: z.ZodEnum<{
            duplicate: "duplicate";
            incorrect_details: "incorrect_details";
            not_real: "not_real";
            something_else: "something_else";
        }>;
        acceptedAt: z.ZodString;
        deadlineAt: z.ZodString;
        adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
            status: z.ZodLiteral<"pending">;
            rejectionId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            status: z.ZodLiteral<"applied">;
            rejectionId: z.ZodString;
            originalBillingEventId: z.ZodString;
            correctionBillingEventId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            status: z.ZodLiteral<"not_needed">;
            rejectionId: z.ZodString;
            originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>], "status">;
    }, z.core.$strip>;
}, z.core.$strip>;
export type RejectIssueOutput = z.infer<typeof RejectIssueOutputSchema>;
export declare const ResolveIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    statusResolvedAt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ResolveIssueInput = z.infer<typeof ResolveIssueInputSchema>;
export declare const ResolveIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export type ResolveIssueOutput = z.infer<typeof ResolveIssueOutputSchema>;
export declare const IgnoreIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type IgnoreIssueInput = z.infer<typeof IgnoreIssueInputSchema>;
export declare const IgnoreIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export type IgnoreIssueOutput = z.infer<typeof IgnoreIssueOutputSchema>;
export declare const ReopenIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ReopenIssueInput = z.infer<typeof ReopenIssueInputSchema>;
export declare const ReopenIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export type ReopenIssueOutput = z.infer<typeof ReopenIssueOutputSchema>;
export declare const ReassignAndReopenIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    targetComponentId: z.ZodString;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ReassignAndReopenIssueInput = z.infer<typeof ReassignAndReopenIssueInputSchema>;
export declare const ReassignAndReopenIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
    sourceComponentId: z.ZodString;
    targetComponentId: z.ZodString;
}, z.core.$strip>;
export type ReassignAndReopenIssueOutput = z.infer<typeof ReassignAndReopenIssueOutputSchema>;
export declare const UpdateIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
    severity: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>;
    types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>>;
    categories: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>>;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateIssueInput = z.infer<typeof UpdateIssueInputSchema>;
export declare const UpdateIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
    changed: z.ZodBoolean;
}, z.core.$strip>;
export type UpdateIssueOutput = z.infer<typeof UpdateIssueOutputSchema>;
export declare const MuteIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type MuteIssueInput = z.infer<typeof MuteIssueInputSchema>;
export declare const MuteIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export type MuteIssueOutput = z.infer<typeof MuteIssueOutputSchema>;
export declare const UnmuteIssueInputSchema: z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>;
export type UnmuteIssueInput = z.infer<typeof UnmuteIssueInputSchema>;
export declare const UnmuteIssueOutputSchema: z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UnmuteIssueOutput = z.infer<typeof UnmuteIssueOutputSchema>;
export declare const createIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    sourceThreadId: z.ZodOptional<z.ZodString>;
    clientRequestId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    contentMdx: z.ZodOptional<z.ZodString>;
    summary: z.ZodOptional<z.ZodString>;
    severity: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>;
    types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>>;
    categories: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>>;
    componentId: z.ZodOptional<z.ZodString>;
    statusStartedAt: z.ZodOptional<z.ZodString>;
    suspectedPullRequest: z.ZodOptional<z.ZodObject<{
        provider: z.ZodDefault<z.ZodEnum<{
            bitbucket: "bitbucket";
            gitcafe: "gitcafe";
            github: "github";
        }>>;
        repositoryFullName: z.ZodString;
        number: z.ZodNumber;
    }, z.core.$strip>>;
    sample: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
    created: z.ZodBoolean;
    message: z.ZodString;
    duplicateIssueId: z.ZodOptional<z.ZodString>;
    reopened: z.ZodOptional<z.ZodBoolean>;
    possibleDuplicateOfIssueId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const listIssues: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    status: z.ZodOptional<z.ZodEnum<{
        ignored: "ignored";
        open: "open";
        resolved: "resolved";
    }>>;
    severity: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>;
    type: z.ZodOptional<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>;
    category: z.ZodOptional<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>;
    componentId: z.ZodOptional<z.ZodString>;
    causedByPullRequestUrl: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
    sort: z.ZodOptional<z.ZodEnum<{
        newest: "newest";
        oldest: "oldest";
        severity: "severity";
    }>>;
    cursor: z.ZodOptional<z.ZodString>;
    createdAfter: z.ZodOptional<z.ZodString>;
    createdBefore: z.ZodOptional<z.ZodString>;
    eventOccurredFrom: z.ZodOptional<z.ZodString>;
    eventOccurredTo: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    issues: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const searchIssues: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    cursor: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<{
        ignored: "ignored";
        open: "open";
        resolved: "resolved";
    }>>;
    severity: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>;
    type: z.ZodOptional<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>;
    category: z.ZodOptional<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>;
    componentId: z.ZodOptional<z.ZodString>;
    causedByPullRequestUrl: z.ZodOptional<z.ZodString>;
    query: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    includeDeliveryMetadata: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>, z.ZodObject<{
    issues: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
        delivery: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const getIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    updatesCursor: z.ZodOptional<z.ZodString>;
    updatesLimit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
        origin: z.ZodOptional<z.ZodObject<{
            signalId: z.ZodString;
            sensorId: z.ZodNullable<z.ZodString>;
            sensorName: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        issueThreadId: z.ZodNullable<z.ZodString>;
        threadId: z.ZodNullable<z.ZodString>;
        report: z.ZodNullable<z.ZodString>;
        updates: z.ZodArray<z.ZodObject<{
            eventId: z.ZodString;
            eventType: z.ZodEnum<{
                fix_requested: "fix_requested";
                ignored: "ignored";
                muted: "muted";
                rejected: "rejected";
                resolved: "resolved";
                unmuted: "unmuted";
                updated: "updated";
            }>;
            kind: z.ZodEnum<{
                attached_report: "attached_report";
                investigation_report: "investigation_report";
                update: "update";
            }>;
            actorType: z.ZodEnum<{
                agent: "agent";
                system: "system";
                user: "user";
            }>;
            note: z.ZodNullable<z.ZodString>;
            content: z.ZodNullable<z.ZodString>;
            threadId: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
        }, z.core.$strip>>;
        updatesCursor: z.ZodNullable<z.ZodString>;
        investigationThreadIds: z.ZodArray<z.ZodString>;
        slackChannels: z.ZodArray<z.ZodObject<{
            channelId: z.ZodNullable<z.ZodString>;
            channelName: z.ZodNullable<z.ZodString>;
            threadTs: z.ZodNullable<z.ZodString>;
            permalink: z.ZodNullable<z.ZodString>;
            workspaceName: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        microsoftTeamsChannels: z.ZodArray<z.ZodObject<{
            channelName: z.ZodNullable<z.ZodString>;
            permalink: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        rootlyAlerts: z.ZodArray<z.ZodObject<{
            shortId: z.ZodNullable<z.ZodString>;
            url: z.ZodString;
        }, z.core.$strip>>;
        incidentIoAlerts: z.ZodArray<z.ZodObject<{
            alertId: z.ZodNullable<z.ZodString>;
            url: z.ZodString;
        }, z.core.$strip>>;
        pagerDutyIncidents: z.ZodArray<z.ZodObject<{
            incidentNumber: z.ZodNullable<z.ZodString>;
            url: z.ZodString;
        }, z.core.$strip>>;
        taskLinks: z.ZodArray<z.ZodObject<{
            provider: z.ZodEnum<{
                github: "github";
                jira: "jira";
                linear: "linear";
            }>;
            identifier: z.ZodString;
            url: z.ZodString;
        }, z.core.$strip>>;
        pullRequests: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            number: z.ZodNumber;
            repositoryFullName: z.ZodString;
            title: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodString>;
            status: z.ZodNullable<z.ZodEnum<{
                closed: "closed";
                merged: "merged";
                open: "open";
            }>>;
            reviewState: z.ZodNullable<z.ZodEnum<{
                approved: "approved";
                changes_requested: "changes_requested";
                review_required: "review_required";
            }>>;
            checksState: z.ZodNullable<z.ZodEnum<{
                failing: "failing";
                passing: "passing";
                pending: "pending";
            }>>;
            relation: z.ZodEnum<{
                caused_by: "caused_by";
                fixes: "fixes";
            }>;
            source: z.ZodEnum<{
                linked: "linked";
                sazabi: "sazabi";
            }>;
        }, z.core.$strip>>;
        fixes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            requestedAt: z.ZodString;
            requestedBy: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            source: z.ZodEnum<{
                "auto-fix": "auto-fix";
                dashboard: "dashboard";
                "public-api": "public-api";
                slack: "slack";
            }>;
            agent: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                sazabi: "sazabi";
                tembo: "tembo";
                warp: "warp";
            }>;
            dispatchId: z.ZodNullable<z.ZodString>;
            stoppedBy: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            status: z.ZodEnum<{
                cancelled: "cancelled";
                failed: "failed";
                no_pr: "no_pr";
                paused: "paused";
                pr_closed: "pr_closed";
                pr_merged: "pr_merged";
                pr_open: "pr_open";
                queued: "queued";
                running: "running";
                waiting: "waiting";
            }>;
            pullRequests: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                number: z.ZodNumber;
                repositoryFullName: z.ZodString;
                url: z.ZodNullable<z.ZodString>;
                status: z.ZodNullable<z.ZodEnum<{
                    closed: "closed";
                    merged: "merged";
                    open: "open";
                }>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        fixAgents: z.ZodOptional<z.ZodArray<z.ZodObject<{
            connectionId: z.ZodString;
            provider: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                tembo: "tembo";
                warp: "warp";
            }>;
            displayName: z.ZodString;
        }, z.core.$strip>>>;
        fixAgentsNeedingAttention: z.ZodOptional<z.ZodArray<z.ZodObject<{
            connectionId: z.ZodString;
            provider: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                tembo: "tembo";
                warp: "warp";
            }>;
            displayName: z.ZodString;
            reason: z.ZodOptional<z.ZodEnum<{
                needs_attention: "needs_attention";
                needs_owner: "needs_owner";
            }>>;
        }, z.core.$strip>>>;
        fixRepositories: z.ZodOptional<z.ZodArray<z.ZodObject<{
            fullName: z.ZodString;
            url: z.ZodString;
            baseBranch: z.ZodString;
        }, z.core.$strip>>>;
        fixRepository: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            fullName: z.ZodString;
            url: z.ZodString;
            baseBranch: z.ZodString;
        }, z.core.$strip>>>;
        fixAgentDefault: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            connectionId: z.ZodString;
            provider: z.ZodEnum<{
                capy: "capy";
                claude: "claude";
                codex: "codex";
                cursor: "cursor";
                devin: "devin";
                hoplite: "hoplite";
                replicas: "replicas";
                tembo: "tembo";
                warp: "warp";
            }>;
            displayName: z.ZodString;
            environment: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        hasUnread: z.ZodNullable<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const listIssueHistory: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    events: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        eventType: z.ZodEnum<{
            created: "created";
            fix_requested: "fix_requested";
            ignored: "ignored";
            muted: "muted";
            rejected: "rejected";
            resolved: "resolved";
            unmuted: "unmuted";
            updated: "updated";
        }>;
        actorType: z.ZodEnum<{
            agent: "agent";
            system: "system";
            user: "user";
        }>;
        actorName: z.ZodNullable<z.ZodString>;
        note: z.ZodNullable<z.ZodString>;
        metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        mdxSource: z.ZodNullable<z.ZodString>;
        mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
        mdxDocument: z.ZodNullable<z.ZodObject<{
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
        ref: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const requestIssueFix: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    agent: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
        provider: z.ZodLiteral<"sazabi">;
        repositoryUrl: z.ZodOptional<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        provider: z.ZodEnum<{
            capy: "capy";
            claude: "claude";
            codex: "codex";
            cursor: "cursor";
            devin: "devin";
            hoplite: "hoplite";
            replicas: "replicas";
            tembo: "tembo";
            warp: "warp";
        }>;
        connectionId: z.ZodOptional<z.ZodString>;
        repositoryUrl: z.ZodOptional<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodString>;
        environmentId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>]>>;
    clientRequestId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    issueId: z.ZodString;
    projectId: z.ZodString;
    issueThreadId: z.ZodString;
    dispatchId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const markIssueRead: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    issueId: z.ZodString;
    lastReadAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const markIssueUnread: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    issueId: z.ZodString;
    lastReadAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const resolveIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    statusResolvedAt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const updateIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    severity: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>;
    types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>>;
    categories: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        abuse_and_fraud: "abuse_and_fraud";
        active_attack: "active_attack";
        agent_misbehavior: "agent_misbehavior";
        background_job_failure: "background_job_failure";
        business_flow_breakage: "business_flow_breakage";
        capacity_risk: "capacity_risk";
        configuration_drift: "configuration_drift";
        cost_anomaly: "cost_anomaly";
        data_integrity: "data_integrity";
        dependency_failure: "dependency_failure";
        exposure: "exposure";
        frontend_breakage: "frontend_breakage";
        observability_gap: "observability_gap";
        outage: "outage";
        performance_degradation: "performance_degradation";
        regression: "regression";
        silent_failure: "silent_failure";
        suspicious_access: "suspicious_access";
    }>>>;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
    changed: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const getIssueAgentPrompt: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    prompt: z.ZodString;
    version: z.ZodNumber;
}, z.core.$strip>, "api">;
export declare const linkIssuePullRequest: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    url: z.ZodString;
    relation: z.ZodDefault<z.ZodEnum<{
        caused_by: "caused_by";
        fixes: "fixes";
    }>>;
}, z.core.$strip>, z.ZodObject<{
    pullRequest: z.ZodObject<{
        id: z.ZodString;
        number: z.ZodNumber;
        repositoryFullName: z.ZodString;
        title: z.ZodNullable<z.ZodString>;
        url: z.ZodNullable<z.ZodString>;
        status: z.ZodNullable<z.ZodEnum<{
            closed: "closed";
            merged: "merged";
            open: "open";
        }>>;
        reviewState: z.ZodNullable<z.ZodEnum<{
            approved: "approved";
            changes_requested: "changes_requested";
            review_required: "review_required";
        }>>;
        checksState: z.ZodNullable<z.ZodEnum<{
            failing: "failing";
            passing: "passing";
            pending: "pending";
        }>>;
        relation: z.ZodEnum<{
            caused_by: "caused_by";
            fixes: "fixes";
        }>;
        source: z.ZodEnum<{
            linked: "linked";
            sazabi: "sazabi";
        }>;
    }, z.core.$strip>;
    created: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const linkIssueTask: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    task: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    taskLink: z.ZodObject<{
        provider: z.ZodEnum<{
            github: "github";
            jira: "jira";
            linear: "linear";
        }>;
        identifier: z.ZodString;
        url: z.ZodString;
    }, z.core.$strip>;
    created: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const createIssueTask: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    taskLink: z.ZodObject<{
        provider: z.ZodEnum<{
            github: "github";
            jira: "jira";
            linear: "linear";
        }>;
        identifier: z.ZodString;
        url: z.ZodString;
    }, z.core.$strip>;
    created: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const unlinkIssuePullRequest: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    url: z.ZodString;
    relation: z.ZodEnum<{
        caused_by: "caused_by";
        fixes: "fixes";
    }>;
}, z.core.$strip>, z.ZodObject<{
    removed: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const getIssueRejectionContext: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    context: z.ZodObject<{
        issueId: z.ZodString;
        rejection: z.ZodOptional<z.ZodObject<{
            rejectedAt: z.ZodNullable<z.ZodString>;
            actorName: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        reasonChoices: z.ZodArray<z.ZodEnum<{
            duplicate: "duplicate";
            incorrect_details: "incorrect_details";
            not_real: "not_real";
            something_else: "something_else";
        }>>;
        cycleLabel: z.ZodOptional<z.ZodString>;
        eligible: z.ZodBoolean;
        reason: z.ZodOptional<z.ZodEnum<{
            already_invoiced: "already_invoiced";
            already_rejected: "already_rejected";
            configuration_unavailable: "configuration_unavailable";
            expired: "expired";
            invalid_issue_state: "invalid_issue_state";
            issue_deleted: "issue_deleted";
            issue_not_found: "issue_not_found";
            quota_exhausted: "quota_exhausted";
        }>>;
        billingCycleId: z.ZodOptional<z.ZodString>;
        cycleStartsAt: z.ZodOptional<z.ZodString>;
        cycleEndsAt: z.ZodOptional<z.ZodString>;
        deadlineAt: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodNumber>;
        used: z.ZodOptional<z.ZodNumber>;
        remaining: z.ZodOptional<z.ZodNumber>;
        billingEffect: z.ZodOptional<z.ZodObject<{
            kind: z.ZodLiteral<"issue_usage_unit_correction">;
            currency: z.ZodString;
            unitPrice: z.ZodString;
        }, z.core.$strip>>;
        receipt: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            issueId: z.ZodString;
            billingCycleId: z.ZodString;
            actorUserId: z.ZodString;
            reason: z.ZodEnum<{
                duplicate: "duplicate";
                incorrect_details: "incorrect_details";
                not_real: "not_real";
                something_else: "something_else";
            }>;
            acceptedAt: z.ZodString;
            deadlineAt: z.ZodString;
            adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
                status: z.ZodLiteral<"pending">;
                rejectionId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                status: z.ZodLiteral<"applied">;
                rejectionId: z.ZodString;
                originalBillingEventId: z.ZodString;
                correctionBillingEventId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                status: z.ZodLiteral<"not_needed">;
                rejectionId: z.ZodString;
                originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>], "status">;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const rejectIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    reason: z.ZodEnum<{
        duplicate: "duplicate";
        incorrect_details: "incorrect_details";
        not_real: "not_real";
        something_else: "something_else";
    }>;
}, z.core.$strip>, z.ZodObject<{
    replay: z.ZodBoolean;
    receipt: z.ZodObject<{
        id: z.ZodString;
        issueId: z.ZodString;
        billingCycleId: z.ZodString;
        actorUserId: z.ZodString;
        reason: z.ZodEnum<{
            duplicate: "duplicate";
            incorrect_details: "incorrect_details";
            not_real: "not_real";
            something_else: "something_else";
        }>;
        acceptedAt: z.ZodString;
        deadlineAt: z.ZodString;
        adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
            status: z.ZodLiteral<"pending">;
            rejectionId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            status: z.ZodLiteral<"applied">;
            rejectionId: z.ZodString;
            originalBillingEventId: z.ZodString;
            correctionBillingEventId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            status: z.ZodLiteral<"not_needed">;
            rejectionId: z.ZodString;
            originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>], "status">;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const ignoreIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const reopenIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const reassignAndReopenIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
    targetComponentId: z.ZodString;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
    sourceComponentId: z.ZodString;
    targetComponentId: z.ZodString;
}, z.core.$strip>, "api">;
export declare const muteIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const unmuteIssue: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    issueId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    issue: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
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
        types: z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        categories: z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodNullable<z.ZodString>;
        componentName: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
        mutedAt: z.ZodNullable<z.ZodString>;
        muteHitCount: z.ZodNumber;
        lastActivityAt: z.ZodNullable<z.ZodString>;
        lastDeliveredAt: z.ZodNullable<z.ZodString>;
        locked: z.ZodBoolean;
        redacted: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const issuesContract: {
    readonly create: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        sourceThreadId: z.ZodOptional<z.ZodString>;
        clientRequestId: z.ZodOptional<z.ZodString>;
        projectId: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        contentMdx: z.ZodOptional<z.ZodString>;
        summary: z.ZodOptional<z.ZodString>;
        severity: z.ZodOptional<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        categories: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>>;
        componentId: z.ZodOptional<z.ZodString>;
        statusStartedAt: z.ZodOptional<z.ZodString>;
        suspectedPullRequest: z.ZodOptional<z.ZodObject<{
            provider: z.ZodDefault<z.ZodEnum<{
                bitbucket: "bitbucket";
                gitcafe: "gitcafe";
                github: "github";
            }>>;
            repositoryFullName: z.ZodString;
            number: z.ZodNumber;
        }, z.core.$strip>>;
        sample: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
        created: z.ZodBoolean;
        message: z.ZodString;
        duplicateIssueId: z.ZodOptional<z.ZodString>;
        reopened: z.ZodOptional<z.ZodBoolean>;
        possibleDuplicateOfIssueId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly list: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        status: z.ZodOptional<z.ZodEnum<{
            ignored: "ignored";
            open: "open";
            resolved: "resolved";
        }>>;
        severity: z.ZodOptional<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>;
        type: z.ZodOptional<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        category: z.ZodOptional<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodOptional<z.ZodString>;
        causedByPullRequestUrl: z.ZodOptional<z.ZodString>;
        projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
        sort: z.ZodOptional<z.ZodEnum<{
            newest: "newest";
            oldest: "oldest";
            severity: "severity";
        }>>;
        cursor: z.ZodOptional<z.ZodString>;
        createdAfter: z.ZodOptional<z.ZodString>;
        createdBefore: z.ZodOptional<z.ZodString>;
        eventOccurredFrom: z.ZodOptional<z.ZodString>;
        eventOccurredTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        issues: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly search: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        cursor: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<{
            ignored: "ignored";
            open: "open";
            resolved: "resolved";
        }>>;
        severity: z.ZodOptional<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>;
        type: z.ZodOptional<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>;
        category: z.ZodOptional<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>;
        componentId: z.ZodOptional<z.ZodString>;
        causedByPullRequestUrl: z.ZodOptional<z.ZodString>;
        query: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        includeDeliveryMetadata: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
    }, z.core.$strip>, z.ZodObject<{
        issues: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
            delivery: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly get: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        updatesCursor: z.ZodOptional<z.ZodString>;
        updatesLimit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
            origin: z.ZodOptional<z.ZodObject<{
                signalId: z.ZodString;
                sensorId: z.ZodNullable<z.ZodString>;
                sensorName: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            issueThreadId: z.ZodNullable<z.ZodString>;
            threadId: z.ZodNullable<z.ZodString>;
            report: z.ZodNullable<z.ZodString>;
            updates: z.ZodArray<z.ZodObject<{
                eventId: z.ZodString;
                eventType: z.ZodEnum<{
                    fix_requested: "fix_requested";
                    ignored: "ignored";
                    muted: "muted";
                    rejected: "rejected";
                    resolved: "resolved";
                    unmuted: "unmuted";
                    updated: "updated";
                }>;
                kind: z.ZodEnum<{
                    attached_report: "attached_report";
                    investigation_report: "investigation_report";
                    update: "update";
                }>;
                actorType: z.ZodEnum<{
                    agent: "agent";
                    system: "system";
                    user: "user";
                }>;
                note: z.ZodNullable<z.ZodString>;
                content: z.ZodNullable<z.ZodString>;
                threadId: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
            }, z.core.$strip>>;
            updatesCursor: z.ZodNullable<z.ZodString>;
            investigationThreadIds: z.ZodArray<z.ZodString>;
            slackChannels: z.ZodArray<z.ZodObject<{
                channelId: z.ZodNullable<z.ZodString>;
                channelName: z.ZodNullable<z.ZodString>;
                threadTs: z.ZodNullable<z.ZodString>;
                permalink: z.ZodNullable<z.ZodString>;
                workspaceName: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            microsoftTeamsChannels: z.ZodArray<z.ZodObject<{
                channelName: z.ZodNullable<z.ZodString>;
                permalink: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            rootlyAlerts: z.ZodArray<z.ZodObject<{
                shortId: z.ZodNullable<z.ZodString>;
                url: z.ZodString;
            }, z.core.$strip>>;
            incidentIoAlerts: z.ZodArray<z.ZodObject<{
                alertId: z.ZodNullable<z.ZodString>;
                url: z.ZodString;
            }, z.core.$strip>>;
            pagerDutyIncidents: z.ZodArray<z.ZodObject<{
                incidentNumber: z.ZodNullable<z.ZodString>;
                url: z.ZodString;
            }, z.core.$strip>>;
            taskLinks: z.ZodArray<z.ZodObject<{
                provider: z.ZodEnum<{
                    github: "github";
                    jira: "jira";
                    linear: "linear";
                }>;
                identifier: z.ZodString;
                url: z.ZodString;
            }, z.core.$strip>>;
            pullRequests: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                number: z.ZodNumber;
                repositoryFullName: z.ZodString;
                title: z.ZodNullable<z.ZodString>;
                url: z.ZodNullable<z.ZodString>;
                status: z.ZodNullable<z.ZodEnum<{
                    closed: "closed";
                    merged: "merged";
                    open: "open";
                }>>;
                reviewState: z.ZodNullable<z.ZodEnum<{
                    approved: "approved";
                    changes_requested: "changes_requested";
                    review_required: "review_required";
                }>>;
                checksState: z.ZodNullable<z.ZodEnum<{
                    failing: "failing";
                    passing: "passing";
                    pending: "pending";
                }>>;
                relation: z.ZodEnum<{
                    caused_by: "caused_by";
                    fixes: "fixes";
                }>;
                source: z.ZodEnum<{
                    linked: "linked";
                    sazabi: "sazabi";
                }>;
            }, z.core.$strip>>;
            fixes: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                requestedAt: z.ZodString;
                requestedBy: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                source: z.ZodEnum<{
                    "auto-fix": "auto-fix";
                    dashboard: "dashboard";
                    "public-api": "public-api";
                    slack: "slack";
                }>;
                agent: z.ZodEnum<{
                    capy: "capy";
                    claude: "claude";
                    codex: "codex";
                    cursor: "cursor";
                    devin: "devin";
                    hoplite: "hoplite";
                    replicas: "replicas";
                    sazabi: "sazabi";
                    tembo: "tembo";
                    warp: "warp";
                }>;
                dispatchId: z.ZodNullable<z.ZodString>;
                stoppedBy: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                status: z.ZodEnum<{
                    cancelled: "cancelled";
                    failed: "failed";
                    no_pr: "no_pr";
                    paused: "paused";
                    pr_closed: "pr_closed";
                    pr_merged: "pr_merged";
                    pr_open: "pr_open";
                    queued: "queued";
                    running: "running";
                    waiting: "waiting";
                }>;
                pullRequests: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    number: z.ZodNumber;
                    repositoryFullName: z.ZodString;
                    url: z.ZodNullable<z.ZodString>;
                    status: z.ZodNullable<z.ZodEnum<{
                        closed: "closed";
                        merged: "merged";
                        open: "open";
                    }>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            fixAgents: z.ZodOptional<z.ZodArray<z.ZodObject<{
                connectionId: z.ZodString;
                provider: z.ZodEnum<{
                    capy: "capy";
                    claude: "claude";
                    codex: "codex";
                    cursor: "cursor";
                    devin: "devin";
                    hoplite: "hoplite";
                    replicas: "replicas";
                    tembo: "tembo";
                    warp: "warp";
                }>;
                displayName: z.ZodString;
            }, z.core.$strip>>>;
            fixAgentsNeedingAttention: z.ZodOptional<z.ZodArray<z.ZodObject<{
                connectionId: z.ZodString;
                provider: z.ZodEnum<{
                    capy: "capy";
                    claude: "claude";
                    codex: "codex";
                    cursor: "cursor";
                    devin: "devin";
                    hoplite: "hoplite";
                    replicas: "replicas";
                    tembo: "tembo";
                    warp: "warp";
                }>;
                displayName: z.ZodString;
                reason: z.ZodOptional<z.ZodEnum<{
                    needs_attention: "needs_attention";
                    needs_owner: "needs_owner";
                }>>;
            }, z.core.$strip>>>;
            fixRepositories: z.ZodOptional<z.ZodArray<z.ZodObject<{
                fullName: z.ZodString;
                url: z.ZodString;
                baseBranch: z.ZodString;
            }, z.core.$strip>>>;
            fixRepository: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                fullName: z.ZodString;
                url: z.ZodString;
                baseBranch: z.ZodString;
            }, z.core.$strip>>>;
            fixAgentDefault: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                connectionId: z.ZodString;
                provider: z.ZodEnum<{
                    capy: "capy";
                    claude: "claude";
                    codex: "codex";
                    cursor: "cursor";
                    devin: "devin";
                    hoplite: "hoplite";
                    replicas: "replicas";
                    tembo: "tembo";
                    warp: "warp";
                }>;
                displayName: z.ZodString;
                environment: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            hasUnread: z.ZodNullable<z.ZodBoolean>;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly update: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        severity: z.ZodOptional<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        categories: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            abuse_and_fraud: "abuse_and_fraud";
            active_attack: "active_attack";
            agent_misbehavior: "agent_misbehavior";
            background_job_failure: "background_job_failure";
            business_flow_breakage: "business_flow_breakage";
            capacity_risk: "capacity_risk";
            configuration_drift: "configuration_drift";
            cost_anomaly: "cost_anomaly";
            data_integrity: "data_integrity";
            dependency_failure: "dependency_failure";
            exposure: "exposure";
            frontend_breakage: "frontend_breakage";
            observability_gap: "observability_gap";
            outage: "outage";
            performance_degradation: "performance_degradation";
            regression: "regression";
            silent_failure: "silent_failure";
            suspicious_access: "suspicious_access";
        }>>>;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
        changed: z.ZodBoolean;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly getAgentPrompt: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        prompt: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly linkPullRequest: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        url: z.ZodString;
        relation: z.ZodDefault<z.ZodEnum<{
            caused_by: "caused_by";
            fixes: "fixes";
        }>>;
    }, z.core.$strip>, z.ZodObject<{
        pullRequest: z.ZodObject<{
            id: z.ZodString;
            number: z.ZodNumber;
            repositoryFullName: z.ZodString;
            title: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodString>;
            status: z.ZodNullable<z.ZodEnum<{
                closed: "closed";
                merged: "merged";
                open: "open";
            }>>;
            reviewState: z.ZodNullable<z.ZodEnum<{
                approved: "approved";
                changes_requested: "changes_requested";
                review_required: "review_required";
            }>>;
            checksState: z.ZodNullable<z.ZodEnum<{
                failing: "failing";
                passing: "passing";
                pending: "pending";
            }>>;
            relation: z.ZodEnum<{
                caused_by: "caused_by";
                fixes: "fixes";
            }>;
            source: z.ZodEnum<{
                linked: "linked";
                sazabi: "sazabi";
            }>;
        }, z.core.$strip>;
        created: z.ZodBoolean;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly unlinkPullRequest: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        url: z.ZodString;
        relation: z.ZodEnum<{
            caused_by: "caused_by";
            fixes: "fixes";
        }>;
    }, z.core.$strip>, z.ZodObject<{
        removed: z.ZodBoolean;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly getRejectionContext: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        context: z.ZodObject<{
            issueId: z.ZodString;
            rejection: z.ZodOptional<z.ZodObject<{
                rejectedAt: z.ZodNullable<z.ZodString>;
                actorName: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            reasonChoices: z.ZodArray<z.ZodEnum<{
                duplicate: "duplicate";
                incorrect_details: "incorrect_details";
                not_real: "not_real";
                something_else: "something_else";
            }>>;
            cycleLabel: z.ZodOptional<z.ZodString>;
            eligible: z.ZodBoolean;
            reason: z.ZodOptional<z.ZodEnum<{
                already_invoiced: "already_invoiced";
                already_rejected: "already_rejected";
                configuration_unavailable: "configuration_unavailable";
                expired: "expired";
                invalid_issue_state: "invalid_issue_state";
                issue_deleted: "issue_deleted";
                issue_not_found: "issue_not_found";
                quota_exhausted: "quota_exhausted";
            }>>;
            billingCycleId: z.ZodOptional<z.ZodString>;
            cycleStartsAt: z.ZodOptional<z.ZodString>;
            cycleEndsAt: z.ZodOptional<z.ZodString>;
            deadlineAt: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            used: z.ZodOptional<z.ZodNumber>;
            remaining: z.ZodOptional<z.ZodNumber>;
            billingEffect: z.ZodOptional<z.ZodObject<{
                kind: z.ZodLiteral<"issue_usage_unit_correction">;
                currency: z.ZodString;
                unitPrice: z.ZodString;
            }, z.core.$strip>>;
            receipt: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                issueId: z.ZodString;
                billingCycleId: z.ZodString;
                actorUserId: z.ZodString;
                reason: z.ZodEnum<{
                    duplicate: "duplicate";
                    incorrect_details: "incorrect_details";
                    not_real: "not_real";
                    something_else: "something_else";
                }>;
                acceptedAt: z.ZodString;
                deadlineAt: z.ZodString;
                adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    status: z.ZodLiteral<"pending">;
                    rejectionId: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    status: z.ZodLiteral<"applied">;
                    rejectionId: z.ZodString;
                    originalBillingEventId: z.ZodString;
                    correctionBillingEventId: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    status: z.ZodLiteral<"not_needed">;
                    rejectionId: z.ZodString;
                    originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>], "status">;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly reject: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        reason: z.ZodEnum<{
            duplicate: "duplicate";
            incorrect_details: "incorrect_details";
            not_real: "not_real";
            something_else: "something_else";
        }>;
    }, z.core.$strip>, z.ZodObject<{
        replay: z.ZodBoolean;
        receipt: z.ZodObject<{
            id: z.ZodString;
            issueId: z.ZodString;
            billingCycleId: z.ZodString;
            actorUserId: z.ZodString;
            reason: z.ZodEnum<{
                duplicate: "duplicate";
                incorrect_details: "incorrect_details";
                not_real: "not_real";
                something_else: "something_else";
            }>;
            acceptedAt: z.ZodString;
            deadlineAt: z.ZodString;
            adjustment: z.ZodDiscriminatedUnion<[z.ZodObject<{
                status: z.ZodLiteral<"pending">;
                rejectionId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                status: z.ZodLiteral<"applied">;
                rejectionId: z.ZodString;
                originalBillingEventId: z.ZodString;
                correctionBillingEventId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                status: z.ZodLiteral<"not_needed">;
                rejectionId: z.ZodString;
                originalBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                correctionBillingEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>], "status">;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly resolve: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        statusResolvedAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly ignore: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly reopen: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly reassignAndReopen: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
        targetComponentId: z.ZodString;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
        sourceComponentId: z.ZodString;
        targetComponentId: z.ZodString;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly mute: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly unmute: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        issue: z.ZodObject<{
            id: z.ZodString;
            projectId: z.ZodString;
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
            types: z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>;
            categories: z.ZodArray<z.ZodEnum<{
                abuse_and_fraud: "abuse_and_fraud";
                active_attack: "active_attack";
                agent_misbehavior: "agent_misbehavior";
                background_job_failure: "background_job_failure";
                business_flow_breakage: "business_flow_breakage";
                capacity_risk: "capacity_risk";
                configuration_drift: "configuration_drift";
                cost_anomaly: "cost_anomaly";
                data_integrity: "data_integrity";
                dependency_failure: "dependency_failure";
                exposure: "exposure";
                frontend_breakage: "frontend_breakage";
                observability_gap: "observability_gap";
                outage: "outage";
                performance_degradation: "performance_degradation";
                regression: "regression";
                silent_failure: "silent_failure";
                suspicious_access: "suspicious_access";
            }>>;
            componentId: z.ZodNullable<z.ZodString>;
            componentName: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
            mutedAt: z.ZodNullable<z.ZodString>;
            muteHitCount: z.ZodNumber;
            lastActivityAt: z.ZodNullable<z.ZodString>;
            lastDeliveredAt: z.ZodNullable<z.ZodString>;
            locked: z.ZodBoolean;
            redacted: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly read: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        issueId: z.ZodString;
        lastReadAt: z.ZodString;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly unread: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        issueId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        issueId: z.ZodString;
        lastReadAt: z.ZodString;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly history: {
        readonly list: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            issueId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            events: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                eventType: z.ZodEnum<{
                    created: "created";
                    fix_requested: "fix_requested";
                    ignored: "ignored";
                    muted: "muted";
                    rejected: "rejected";
                    resolved: "resolved";
                    unmuted: "unmuted";
                    updated: "updated";
                }>;
                actorType: z.ZodEnum<{
                    agent: "agent";
                    system: "system";
                    user: "user";
                }>;
                actorName: z.ZodNullable<z.ZodString>;
                note: z.ZodNullable<z.ZodString>;
                metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                mdxSource: z.ZodNullable<z.ZodString>;
                mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
                mdxDocument: z.ZodNullable<z.ZodObject<{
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
                ref: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    };
    readonly fixes: {
        readonly create: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            issueId: z.ZodString;
            agent: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
                provider: z.ZodLiteral<"sazabi">;
                repositoryUrl: z.ZodOptional<z.ZodString>;
                baseBranch: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                provider: z.ZodEnum<{
                    capy: "capy";
                    claude: "claude";
                    codex: "codex";
                    cursor: "cursor";
                    devin: "devin";
                    hoplite: "hoplite";
                    replicas: "replicas";
                    tembo: "tembo";
                    warp: "warp";
                }>;
                connectionId: z.ZodOptional<z.ZodString>;
                repositoryUrl: z.ZodOptional<z.ZodString>;
                baseBranch: z.ZodOptional<z.ZodString>;
                environmentId: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>]>>;
            clientRequestId: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            issueId: z.ZodString;
            projectId: z.ZodString;
            issueThreadId: z.ZodString;
            dispatchId: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    };
};
