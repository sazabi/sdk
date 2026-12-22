import { z } from "zod";
declare const cell: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>;
type Cell = z.infer<typeof cell>;
export interface TableDatasetFilter {
    field: string;
    op: "eq" | "neq" | "in" | "exists";
    value?: Cell | Cell[];
    contextField?: string;
}
export type TableDatasetExpression = {
    op: "literal";
    value: Cell;
} | {
    op: "field";
    field: string;
} | {
    op: "aggregate";
    source: string;
    aggregate: "count" | "distinct" | "sum" | "list" | "first";
    field?: string;
    /** Render each list item in the source row's context. */
    item?: TableDatasetExpression;
    where?: TableDatasetFilter[];
    membership?: {
        field: string;
        source: string;
        key: string;
    };
} | {
    op: "add" | "subtract" | "multiply" | "divide" | "relative_change";
    left: TableDatasetExpression;
    right: TableDatasetExpression;
} | {
    op: "format";
    value: TableDatasetExpression;
    style: "percent" | "number";
    digits?: number;
    signed?: boolean;
    zeroLabel?: string;
    unitSuffix?: string;
} | {
    op: "concat";
    values: TableDatasetExpression[];
    separator?: string;
} | {
    op: "coalesce";
    values: TableDatasetExpression[];
} | {
    op: "map";
    value: TableDatasetExpression;
    values: Record<string, Cell>;
};
export declare const tableDatasetSchema: z.ZodPipe<z.ZodUnknown, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        query: z.ZodOptional<z.ZodObject<{
            version: z.ZodLiteral<2>;
            predicate: z.ZodType<import("../log-query-protocol/index.js").PredicateTree<{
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
            }>, unknown, z.core.$ZodTypeInternals<import("../log-query-protocol/index.js").PredicateTree<{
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
            }>, unknown>>;
            dimensions: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"service">;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"severity">;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"column">;
                name: z.ZodEnum<{
                    "deployment.environment": "deployment.environment";
                    "event.name": "event.name";
                    "http.request.body.size": "http.request.body.size";
                    "http.request.method": "http.request.method";
                    "http.response.body.size": "http.response.body.size";
                    "http.response.status_code": "http.response.status_code";
                    "http.route": "http.route";
                    "k8s.pod.name": "k8s.pod.name";
                    operation_kind: "operation_kind";
                    "server.address": "server.address";
                    severity_text: "severity_text";
                    span_id: "span_id";
                    trace_id: "trace_id";
                    "url.path": "url.path";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"attribute">;
                source: z.ZodEnum<{
                    log: "log";
                    resource: "resource";
                    scope: "scope";
                }>;
                key: z.ZodString;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"body">;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"message">;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"body_json">;
                path: z.ZodArray<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"key">;
                key: z.ZodString;
            }, z.core.$strict>], "kind">>;
            measure: z.ZodDiscriminatedUnion<[z.ZodObject<{
                op: z.ZodLiteral<"count">;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"event_rate">;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"distinct">;
                field: z.ZodType<{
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
                }, unknown, z.core.$ZodTypeInternals<{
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
                }, unknown>>;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"numeric">;
                field: z.ZodType<{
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
                }, unknown, z.core.$ZodTypeInternals<{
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
                }, unknown>>;
                parseAs: z.ZodLiteral<"float64">;
                aggregate: z.ZodEnum<{
                    avg: "avg";
                    max: "max";
                    min: "min";
                    p50: "p50";
                    p95: "p95";
                    p99: "p99";
                    sum: "sum";
                }>;
                invalidValues: z.ZodEnum<{
                    drop: "drop";
                    error: "error";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"recent_rows">;
                limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
                fields: z.ZodOptional<z.ZodArray<z.ZodType<{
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
                }, unknown, z.core.$ZodTypeInternals<{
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
                }, unknown>>>>;
                order: z.ZodOptional<z.ZodEnum<{
                    newest: "newest";
                    oldest: "oldest";
                }>>;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"request_count">;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"error_count">;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"duration">;
                aggregate: z.ZodEnum<{
                    avg: "avg";
                    max: "max";
                    p50: "p50";
                    p95: "p95";
                    p99: "p99";
                    sum: "sum";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                op: z.ZodLiteral<"ratio">;
                numerator: z.ZodType<import("../log-query-protocol/index.js").PredicateTree<{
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
                }>, unknown, z.core.$ZodTypeInternals<import("../log-query-protocol/index.js").PredicateTree<{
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
                }>, unknown>>;
            }, z.core.$strict>], "op">;
            bucket: z.ZodOptional<z.ZodEnum<{
                "10m": "10m";
                "12h": "12h";
                "15m": "15m";
                "1d": "1d";
                "1h": "1h";
                "1m": "1m";
                "1w": "1w";
                "30m": "30m";
                "5m": "5m";
                "6h": "6h";
            }>>;
            output: z.ZodEnum<{
                evidence: "evidence";
                series: "series";
                table: "table";
            }>;
            series: z.ZodOptional<z.ZodObject<{
                limit: z.ZodNumber;
                overflow: z.ZodEnum<{
                    drop: "drop";
                    other: "other";
                }>;
            }, z.core.$strict>>;
            order: z.ZodOptional<z.ZodObject<{
                by: z.ZodEnum<{
                    dimension: "dimension";
                    value: "value";
                }>;
                direction: z.ZodEnum<{
                    asc: "asc";
                    desc: "desc";
                }>;
            }, z.core.$strict>>;
            times: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        lookbackSeconds: z.ZodInt;
        offsetSeconds: z.ZodOptional<z.ZodInt>;
        availableFrom: z.ZodOptional<z.ZodISODateTime>;
    }, z.core.$strict>>;
    rowSource: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodString>;
        key: z.ZodString;
        where: z.ZodOptional<z.ZodArray<z.ZodType<TableDatasetFilter, unknown, z.core.$ZodTypeInternals<TableDatasetFilter, unknown>>>>;
        cells: z.ZodRecord<z.ZodString, z.ZodType<TableDatasetExpression, unknown, z.core.$ZodTypeInternals<TableDatasetExpression, unknown>>>;
        orderBy: z.ZodOptional<z.ZodString>;
        emptyRow: z.ZodOptional<z.ZodObject<{
            cells: z.ZodRecord<z.ZodString, z.ZodType<TableDatasetExpression, unknown, z.core.$ZodTypeInternals<TableDatasetExpression, unknown>>>;
            kind: z.ZodOptional<z.ZodEnum<{
                cohort: "cohort";
                data: "data";
                subtotal: "subtotal";
                total: "total";
            }>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    rows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        cells: z.ZodRecord<z.ZodString, z.ZodType<TableDatasetExpression, unknown, z.core.$ZodTypeInternals<TableDatasetExpression, unknown>>>;
        kind: z.ZodOptional<z.ZodEnum<{
            cohort: "cohort";
            data: "data";
            subtotal: "subtotal";
            total: "total";
        }>>;
    }, z.core.$strict>>>;
}, z.core.$strict>>;
export type TableDataset = z.infer<typeof tableDatasetSchema>;
export {};
