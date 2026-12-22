import { z } from "zod";
/**
 * The longest relative window an invocation may name: the raw `logs`
 * retention (`log_volume_per_minute` keeps the same 90 days). Absolute
 * windows are the caller's own; a window older than what storage holds
 * answers with partial coverage, never a refusal.
 */
export declare const MAX_LOG_QUERY_LOOKBACK_SECONDS: number;
/**
 * The window a query invocation reads. A v2 spec carries no time range: the
 * window is an invocation parameter, resolved by the caller against its
 * clock (`resolveTimeRange`) before the spec is routed.
 */
export declare const logTimeRangeSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"absolute">;
    from: z.ZodISODateTime;
    to: z.ZodISODateTime;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"relative">;
    lookbackSeconds: z.ZodNumber;
}, z.core.$strict>], "kind">;
export type LogTimeRange = z.infer<typeof logTimeRangeSchema>;
/** A window resolved to absolute instants, as every compiled query reads it. */
export declare const resolvedTimeRangeSchema: z.ZodObject<{
    from: z.ZodISODateTime;
    to: z.ZodISODateTime;
}, z.core.$strict>;
export type ResolvedTimeRange = z.infer<typeof resolvedTimeRangeSchema>;
/**
 * A relative lookback resolved against `now` for a caller that does not name
 * the edges. Rollups hold whole minutes for two weeks and whole hours
 * beyond, and answer only windows on their edges (the router never snaps
 * one): both edges floor to that grain, so `to` never reads past `now` into
 * the future, and the window is exactly `lookbackSeconds` wide whenever
 * that is a whole number of grain units, which every caller asks in
 * practice (the dashboard's presets and the CLI's `--last` are minutes or
 * more). A lookback that is not a whole number of grain units still reads
 * at least that far back, never less: flooring `from` to the grain the same
 * way `to` is floored can only push `from` earlier, so the window comes out
 * wider than asked, by less than one grain unit (a 90s lookback at the
 * minute grain resolves to 120s; a 7d lookback plus 1s resolves to 7d plus
 * 1h, past the grain's own switch to hourly). Dashboards resolve their
 * ranges this way, so a panel's buckets sit on the chart's edges;
 * `@sazabi/log-ask`'s `resolveWindow` (`logs.ask` / `logs.executeQuery`)
 * ends a lookback at `now` itself instead, so a question reads the lines of
 * the seconds before it (the rollups read its partial minutes from `logs`).
 */
export declare const alignedRelativeWindow: ({ lookbackSeconds, now, }: {
    lookbackSeconds: number;
    /** Epoch milliseconds the lookback ends at. */
    now: number;
}) => ResolvedTimeRange;
/**
 * How many UTC days a `latestDay` range may span, and how far back the probe
 * for its newest day with data looks: daily snapshots are written once a day,
 * so two weeks tells a late job from a dead one.
 */
export declare const MAX_LATEST_DAY_SPAN_DAYS = 31;
export declare const LATEST_DAY_SEARCH_DAYS = 14;
/**
 * Where an anchored range starts besides a fixed instant: January 1 of the
 * current UTC year ("year to date") or the project's first day of log data
 * ("all time"). Both are resolved at the moment of the read, so a saved
 * default never goes stale at a new year or as data accumulates.
 */
export declare const ANCHORED_RANGE_STARTS: readonly ["startOfYear", "firstData"];
export type AnchoredRangeStart = (typeof ANCHORED_RANGE_STARTS)[number];
/**
 * The windows a dashboard reads: everything `logTimeRangeSchema` accepts plus
 * two kinds only a reader with context can resolve
 * (`resolveDashboardTimeRange`). Log search, the CLI's `--last` and ask keep
 * `logTimeRangeSchema`: a query outside a panel names neither a project's
 * first day nor a snapshot.
 *
 * - `anchored`: a start and an open end (now). A viewer can pick it and a
 *   dashboard can save it as its default (`viewerTimeRangeSchema`).
 * - `latestDay`: the last `days` UTC days ending on the newest UTC day on
 *   which the panel's `population` (default: its own whole query) has data, for a panel that reads a daily
 *   snapshot whatever range the viewer picked. Only a panel can pin it
 *   (`dashboardTimeRangeSchema`): the dashboard as a whole has no query to
 *   find a latest day in.
 */
export declare const viewerTimeRangeSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"absolute">;
    from: z.ZodISODateTime;
    to: z.ZodISODateTime;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"relative">;
    lookbackSeconds: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"anchored">;
    from: z.ZodUnion<readonly [z.ZodISODateTime, z.ZodEnum<{
        firstData: "firstData";
        startOfYear: "startOfYear";
    }>]>;
}, z.core.$strict>], "kind">;
export type ViewerTimeRange = z.infer<typeof viewerTimeRangeSchema>;
export declare const dashboardTimeRangeSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"absolute">;
    from: z.ZodISODateTime;
    to: z.ZodISODateTime;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"relative">;
    lookbackSeconds: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"anchored">;
    from: z.ZodUnion<readonly [z.ZodISODateTime, z.ZodEnum<{
        firstData: "firstData";
        startOfYear: "startOfYear";
    }>]>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"latestDay">;
    days: z.ZodOptional<z.ZodNumber>;
    population: z.ZodOptional<z.ZodType<import("./plan/index.js").PredicateTree<{
        kind: "body_json";
        path: string[];
    } | {
        kind: "service";
    } | {
        kind: "severity";
    } | {
        kind: "column";
        name: "deployment.environment" | "event.name" | "http.request.body.size" | "http.request.method" | "http.response.body.size" | "http.response.status_code" | "http.route" | "k8s.pod.name" | "operation_kind" | "server.address" | "severity_text" | "span_id" | "trace_id" | "url.path";
    } | {
        kind: "attribute";
        source: "log" | "resource" | "scope";
        key: string;
    } | {
        kind: "body";
    } | {
        kind: "message";
    } | {
        kind: "key";
        key: string;
    }>, unknown, z.core.$ZodTypeInternals<import("./plan/index.js").PredicateTree<{
        kind: "body_json";
        path: string[];
    } | {
        kind: "service";
    } | {
        kind: "severity";
    } | {
        kind: "column";
        name: "deployment.environment" | "event.name" | "http.request.body.size" | "http.request.method" | "http.response.body.size" | "http.response.status_code" | "http.route" | "k8s.pod.name" | "operation_kind" | "server.address" | "severity_text" | "span_id" | "trace_id" | "url.path";
    } | {
        kind: "attribute";
        source: "log" | "resource" | "scope";
        key: string;
    } | {
        kind: "body";
    } | {
        kind: "message";
    } | {
        kind: "key";
        key: string;
    }>, unknown>>>;
}, z.core.$strict>], "kind">;
export type DashboardTimeRange = z.infer<typeof dashboardTimeRangeSchema>;
/** What a read knows when it resolves a dashboard range. */
export type DashboardTimeRangeContext = {
    /** Epoch milliseconds the read happens at. */
    now: number;
    /** The first instant the project holds log data, or null when it has none. */
    firstDataAt: string | null;
    /** The newest line of the panel's own query, or null when it found none. */
    latestDataAt: string | null;
};
export type DashboardTimeRangeResolution = {
    status: "resolved";
    window: ResolvedTimeRange;
} | {
    status: "unresolved";
    reason: "no_data";
};
/**
 * The one resolver for every dashboard range. Absolute and relative kinds
 * behave as everywhere else. `anchored` ends at `now` on the hour edge the
 * rollups answer for wide windows and starts at its anchor (`firstData`
 * floors to its UTC day). `latestDay` covers whole UTC days ending with the
 * newest day with data, and is unresolved when the reader found no data.
 */
export declare const resolveDashboardTimeRange: (range: DashboardTimeRange, context: DashboardTimeRangeContext) => DashboardTimeRangeResolution;
