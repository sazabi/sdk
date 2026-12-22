import { z } from "zod";
export declare const tableRowKindSchema: z.ZodEnum<{
    cohort: "cohort";
    data: "data";
    subtotal: "subtotal";
    total: "total";
}>;
export declare const tableFormulaSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    op: z.ZodLiteral<"sum">;
    fields: z.ZodArray<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodEnum<{
        add: "add";
        divide: "divide";
        multiply: "multiply";
        subtract: "subtract";
    }>;
    left: z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        field: z.ZodString;
        row: z.ZodOptional<z.ZodString>;
        period: z.ZodOptional<z.ZodEnum<{
            current: "current";
            previous: "previous";
        }>>;
    }, z.core.$strict>]>;
    right: z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        field: z.ZodString;
        row: z.ZodOptional<z.ZodString>;
        period: z.ZodOptional<z.ZodEnum<{
            current: "current";
            previous: "previous";
        }>>;
    }, z.core.$strict>]>;
}, z.core.$strict>], "op">;
/**
 * Where a cell leads: an ordinary href, written inline by the author or read
 * from the row's own field. Every reader follows it the way they follow a
 * link anywhere else; a value that is missing or unsafe to open leaves the
 * cell as ordinary text, so the value stands on its own.
 */
export declare const tableColumnLinkSchema: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
    field: z.ZodString;
}, z.core.$strict>]>;
/**
 * Opens the web or the app itself: an `http(s)` URL, or a path from the app's
 * own root (`/path`, `#anchor`). Anything else, a protocol-relative `//host`
 * included, no reader can safely open as a link.
 */
export declare const isSafeTableLinkHref: (href: string) => boolean;
declare const tableViewShape: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    dataset: z.ZodOptional<z.ZodPipe<z.ZodUnknown, z.ZodObject<{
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
            where: z.ZodOptional<z.ZodArray<z.ZodType<import("./table-dataset.js").TableDatasetFilter, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetFilter, unknown>>>>;
            cells: z.ZodRecord<z.ZodString, z.ZodType<import("./table-dataset.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetExpression, unknown>>>;
            orderBy: z.ZodOptional<z.ZodString>;
            emptyRow: z.ZodOptional<z.ZodObject<{
                cells: z.ZodRecord<z.ZodString, z.ZodType<import("./table-dataset.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetExpression, unknown>>>;
                kind: z.ZodOptional<z.ZodEnum<{
                    cohort: "cohort";
                    data: "data";
                    subtotal: "subtotal";
                    total: "total";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        rows: z.ZodOptional<z.ZodArray<z.ZodObject<{
            cells: z.ZodRecord<z.ZodString, z.ZodType<import("./table-dataset.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetExpression, unknown>>>;
            kind: z.ZodOptional<z.ZodEnum<{
                cohort: "cohort";
                data: "data";
                subtotal: "subtotal";
                total: "total";
            }>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    maxWindowSeconds: z.ZodOptional<z.ZodInt>;
    columns: z.ZodOptional<z.ZodArray<z.ZodObject<{
        field: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        unit: z.ZodOptional<z.ZodString>;
        signed: z.ZodOptional<z.ZodBoolean>;
        changeColor: z.ZodOptional<z.ZodEnum<{
            "negative-good": "negative-good";
            "positive-good": "positive-good";
        }>>;
        formula: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            op: z.ZodLiteral<"sum">;
            fields: z.ZodArray<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            op: z.ZodEnum<{
                add: "add";
                divide: "divide";
                multiply: "multiply";
                subtract: "subtract";
            }>;
            left: z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                field: z.ZodString;
                row: z.ZodOptional<z.ZodString>;
                period: z.ZodOptional<z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>>;
            }, z.core.$strict>]>;
            right: z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                field: z.ZodString;
                row: z.ZodOptional<z.ZodString>;
                period: z.ZodOptional<z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>>;
            }, z.core.$strict>]>;
        }, z.core.$strict>], "op">>;
        link: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            field: z.ZodString;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>>;
    pivot: z.ZodOptional<z.ZodObject<{
        field: z.ZodString;
        values: z.ZodOptional<z.ZodArray<z.ZodString>>;
        fill: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodNull]>>;
    }, z.core.$strict>>;
    rows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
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
        kind: z.ZodOptional<z.ZodEnum<{
            cohort: "cohort";
            data: "data";
            subtotal: "subtotal";
            total: "total";
        }>>;
        dateWindow: z.ZodOptional<z.ZodObject<{
            field: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
            }, z.core.$strict>], "kind">;
            days: z.ZodInt;
        }, z.core.$strict>>;
    }, z.core.$strict>>>;
    rowField: z.ZodOptional<z.ZodString>;
    compare: z.ZodOptional<z.ZodObject<{
        offsetSeconds: z.ZodInt;
        emptyAsUnknown: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export declare const tableViewSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    dataset: z.ZodOptional<z.ZodPipe<z.ZodUnknown, z.ZodObject<{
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
            where: z.ZodOptional<z.ZodArray<z.ZodType<import("./table-dataset.js").TableDatasetFilter, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetFilter, unknown>>>>;
            cells: z.ZodRecord<z.ZodString, z.ZodType<import("./table-dataset.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetExpression, unknown>>>;
            orderBy: z.ZodOptional<z.ZodString>;
            emptyRow: z.ZodOptional<z.ZodObject<{
                cells: z.ZodRecord<z.ZodString, z.ZodType<import("./table-dataset.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetExpression, unknown>>>;
                kind: z.ZodOptional<z.ZodEnum<{
                    cohort: "cohort";
                    data: "data";
                    subtotal: "subtotal";
                    total: "total";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        rows: z.ZodOptional<z.ZodArray<z.ZodObject<{
            cells: z.ZodRecord<z.ZodString, z.ZodType<import("./table-dataset.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("./table-dataset.js").TableDatasetExpression, unknown>>>;
            kind: z.ZodOptional<z.ZodEnum<{
                cohort: "cohort";
                data: "data";
                subtotal: "subtotal";
                total: "total";
            }>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    maxWindowSeconds: z.ZodOptional<z.ZodInt>;
    columns: z.ZodOptional<z.ZodArray<z.ZodObject<{
        field: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        unit: z.ZodOptional<z.ZodString>;
        signed: z.ZodOptional<z.ZodBoolean>;
        changeColor: z.ZodOptional<z.ZodEnum<{
            "negative-good": "negative-good";
            "positive-good": "positive-good";
        }>>;
        formula: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            op: z.ZodLiteral<"sum">;
            fields: z.ZodArray<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            op: z.ZodEnum<{
                add: "add";
                divide: "divide";
                multiply: "multiply";
                subtract: "subtract";
            }>;
            left: z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                field: z.ZodString;
                row: z.ZodOptional<z.ZodString>;
                period: z.ZodOptional<z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>>;
            }, z.core.$strict>]>;
            right: z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                field: z.ZodString;
                row: z.ZodOptional<z.ZodString>;
                period: z.ZodOptional<z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>>;
            }, z.core.$strict>]>;
        }, z.core.$strict>], "op">>;
        link: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            field: z.ZodString;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>>;
    pivot: z.ZodOptional<z.ZodObject<{
        field: z.ZodString;
        values: z.ZodOptional<z.ZodArray<z.ZodString>>;
        fill: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodNull]>>;
    }, z.core.$strict>>;
    rows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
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
        kind: z.ZodOptional<z.ZodEnum<{
            cohort: "cohort";
            data: "data";
            subtotal: "subtotal";
            total: "total";
        }>>;
        dateWindow: z.ZodOptional<z.ZodObject<{
            field: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
            }, z.core.$strict>], "kind">;
            days: z.ZodInt;
        }, z.core.$strict>>;
    }, z.core.$strict>>>;
    rowField: z.ZodOptional<z.ZodString>;
    compare: z.ZodOptional<z.ZodObject<{
        offsetSeconds: z.ZodInt;
        emptyAsUnknown: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type TableView = z.infer<typeof tableViewShape>;
export type TableColumnLink = z.infer<typeof tableColumnLinkSchema>;
export type TableFormula = z.infer<typeof tableFormulaSchema>;
export {};
