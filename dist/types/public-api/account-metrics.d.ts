import { z } from "zod";
export declare const AccountMetricsGetInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    metric: z.ZodEnum<{
        "issues.created": "issues.created";
        "issues.open": "issues.open";
        "issues.resolved": "issues.resolved";
        "logSources.count": "logSources.count";
        "logStreams.count": "logStreams.count";
        "logs.bytes": "logs.bytes";
        "logs.lines": "logs.lines";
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
    projectId: z.ZodOptional<z.ZodUUID>;
    groupBy: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        logSource: "logSource";
        logStream: "logStream";
        project: "project";
        severity: "severity";
        status: "status";
        type: "type";
    }>>>;
}, z.core.$strip>;
export declare const AccountMetricsGetOutputSchema: z.ZodObject<{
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
        "logStreams.count": "logStreams.count";
        "logs.bytes": "logs.bytes";
        "logs.lines": "logs.lines";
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
    projectId: z.ZodOptional<z.ZodUUID>;
    groupBy: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        logSource: "logSource";
        logStream: "logStream";
        project: "project";
        severity: "severity";
        status: "status";
        type: "type";
    }>>>;
}, z.core.$strip>, z.ZodObject<{
    series: z.ZodArray<z.ZodObject<{
        labels: z.ZodRecord<z.ZodString, z.ZodString>;
        points: z.ZodArray<z.ZodTuple<[z.ZodISODateTime, z.ZodNumber], null>>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
