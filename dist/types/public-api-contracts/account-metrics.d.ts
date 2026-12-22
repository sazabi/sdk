import { z } from "zod";
export declare const AccountMetricsGetInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    metric: z.ZodEnum<{
        "issues.created": "issues.created";
        "issues.open": "issues.open";
        "issues.resolved": "issues.resolved";
        "logSources.count": "logSources.count";
        "logSources.health": "logSources.health";
        "logStreams.count": "logStreams.count";
        "logs.bytes": "logs.bytes";
        "logs.lines": "logs.lines";
        "projects.count": "projects.count";
        "sensors.count": "sensors.count";
        "signals.created": "signals.created";
    }>;
    from: z.ZodISODateTime;
    to: z.ZodISODateTime;
    step: z.ZodOptional<z.ZodEnum<{
        "1d": "1d";
        "1h": "1h";
        "1m": "1m";
        "5m": "5m";
    }>>;
    timeZone: z.ZodOptional<z.ZodString>;
    compareTo: z.ZodOptional<z.ZodLiteral<"previousPeriod">>;
    projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
    groupBy: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        component: "component";
        logSource: "logSource";
        logStream: "logStream";
        project: "project";
        severity: "severity";
        status: "status";
        type: "type";
    }>>>;
}, z.core.$strip>;
export declare const AccountMetricsGetOutputSchema: z.ZodObject<{
    sources: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        projectId: z.ZodUUID;
        status: z.ZodEnum<{
            awaiting_first_log: "awaiting_first_log";
            disconnected: "disconnected";
            needs_attention: "needs_attention";
            no_logs_received: "no_logs_received";
            quiet: "quiet";
            receiving: "receiving";
            unknown: "unknown";
        }>;
        lastIngestedAt: z.ZodNullable<z.ZodISODateTime>;
    }, z.core.$strip>>>;
    series: z.ZodArray<z.ZodObject<{
        labels: z.ZodRecord<z.ZodString, z.ZodString>;
        points: z.ZodArray<z.ZodTuple<[z.ZodISODateTime, z.ZodNumber], null>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type AccountMetricsGetInput = z.input<typeof AccountMetricsGetInputSchema>;
export type AccountMetricsGetOutput = z.output<typeof AccountMetricsGetOutputSchema>;
export declare const getAccountMetrics: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    metric: z.ZodEnum<{
        "issues.created": "issues.created";
        "issues.open": "issues.open";
        "issues.resolved": "issues.resolved";
        "logSources.count": "logSources.count";
        "logSources.health": "logSources.health";
        "logStreams.count": "logStreams.count";
        "logs.bytes": "logs.bytes";
        "logs.lines": "logs.lines";
        "projects.count": "projects.count";
        "sensors.count": "sensors.count";
        "signals.created": "signals.created";
    }>;
    from: z.ZodISODateTime;
    to: z.ZodISODateTime;
    step: z.ZodOptional<z.ZodEnum<{
        "1d": "1d";
        "1h": "1h";
        "1m": "1m";
        "5m": "5m";
    }>>;
    timeZone: z.ZodOptional<z.ZodString>;
    compareTo: z.ZodOptional<z.ZodLiteral<"previousPeriod">>;
    projectId: z.ZodOptional<z.ZodUnion<readonly [z.ZodUUID, z.ZodLiteral<"all">]>>;
    groupBy: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        component: "component";
        logSource: "logSource";
        logStream: "logStream";
        project: "project";
        severity: "severity";
        status: "status";
        type: "type";
    }>>>;
}, z.core.$strip>, z.ZodObject<{
    sources: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        projectId: z.ZodUUID;
        status: z.ZodEnum<{
            awaiting_first_log: "awaiting_first_log";
            disconnected: "disconnected";
            needs_attention: "needs_attention";
            no_logs_received: "no_logs_received";
            quiet: "quiet";
            receiving: "receiving";
            unknown: "unknown";
        }>;
        lastIngestedAt: z.ZodNullable<z.ZodISODateTime>;
    }, z.core.$strip>>>;
    series: z.ZodArray<z.ZodObject<{
        labels: z.ZodRecord<z.ZodString, z.ZodString>;
        points: z.ZodArray<z.ZodTuple<[z.ZodISODateTime, z.ZodNumber], null>>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
