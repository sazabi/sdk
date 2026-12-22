import { z } from "zod";
export declare const ListDashboardsInputSchema: z.ZodObject<{
    search: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strict>;
export type ListDashboardsInput = z.infer<typeof ListDashboardsInputSchema>;
export declare const ListDashboardsOutputSchema: z.ZodObject<{
    canCreate: z.ZodOptional<z.ZodBoolean>;
    templates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        version: z.ZodNumber;
        resourceKind: z.ZodLiteral<"dashboard">;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        defaults: z.ZodObject<{
            title: z.ZodString;
            timeRange: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
        }, z.core.$strict>;
        requiredPermissions: z.ZodArray<z.ZodEnum<{
            "dashboards:write": "dashboards:write";
        }>>;
    }, z.core.$strict>>>;
    dashboards: z.ZodArray<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        id: z.ZodUUID;
        slug: z.ZodString;
        title: z.ZodString;
        description: z.ZodString;
        version: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>;
        revision: z.ZodNumber;
        createdAt: z.ZodISODateTime;
        updatedAt: z.ZodISODateTime;
        capabilities: z.ZodObject<{
            update: z.ZodBoolean;
            delete: z.ZodBoolean;
        }, z.core.$strict>;
    }, z.core.$strict>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type ListDashboardsOutput = z.infer<typeof ListDashboardsOutputSchema>;
export declare const GetDashboardInputSchema: z.ZodObject<{
    id: z.ZodUUID;
    includeFiles: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export type GetDashboardInput = z.infer<typeof GetDashboardInputSchema>;
export declare const GetDashboardOutputSchema: z.ZodObject<{
    params: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        default: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>;
    }, z.core.$strict>>>;
    functions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    origin: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"dashboard">;
        dashboardId: z.ZodUUID;
        revision: z.ZodNumber;
        definitionHash: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"template">;
        key: z.ZodString;
        version: z.ZodNumber;
        definitionHash: z.ZodString;
        resolvedInputs: z.ZodObject<{
            title: z.ZodString;
            timeRange: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
        }, z.core.$strict>;
    }, z.core.$strict>], "kind">>;
    id: z.ZodUUID;
    revision: z.ZodNumber;
    definitionHash: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    version: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>;
    source: z.ZodOptional<z.ZodString>;
    byteSize: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type GetDashboardOutput = z.infer<typeof GetDashboardOutputSchema>;
export declare const GetDashboardContentInputSchema: z.ZodObject<{
    id: z.ZodUUID;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export declare const GetDashboardContentOutputSchema: z.ZodFile;
export declare const ValidateDashboardInputSchema: z.ZodObject<{
    input: z.ZodUnion<readonly [z.ZodObject<{
        source: z.ZodString;
        files: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>, z.ZodObject<{
        version: z.ZodLiteral<2>;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
    }, z.core.$strict>]>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export type ValidateDashboardInput = z.infer<typeof ValidateDashboardInputSchema>;
export declare const ValidateDashboardOutputSchema: z.ZodObject<{
    params: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        default: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>;
    }, z.core.$strict>>>;
    functions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    valid: z.ZodBoolean;
    diagnostics: z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        message: z.ZodString;
        severity: z.ZodEnum<{
            error: "error";
            warning: "warning";
        }>;
        line: z.ZodOptional<z.ZodNumber>;
        column: z.ZodOptional<z.ZodNumber>;
        componentId: z.ZodOptional<z.ZodString>;
        artifactPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        propPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        repairHint: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type ValidateDashboardOutput = z.infer<typeof ValidateDashboardOutputSchema>;
export declare const CreateDashboardInputSchema: z.ZodObject<{
    id: z.ZodUUID;
    input: z.ZodUnion<readonly [z.ZodObject<{
        source: z.ZodString;
        files: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>, z.ZodObject<{
        version: z.ZodLiteral<2>;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        template: z.ZodObject<{
            key: z.ZodString;
            version: z.ZodNumber;
            inputs: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                timeRange: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "kind">>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
    }, z.core.$strict>, z.ZodObject<{
        dashboard: z.ZodObject<{
            id: z.ZodUUID;
            revision: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>]>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export type CreateDashboardInput = z.infer<typeof CreateDashboardInputSchema>;
export declare const UpdateDashboardInputSchema: z.ZodObject<{
    id: z.ZodUUID;
    input: z.ZodUnion<readonly [z.ZodObject<{
        source: z.ZodString;
        files: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>, z.ZodObject<{
        version: z.ZodLiteral<2>;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
        baseRevision: z.ZodNumber;
    }, z.core.$strict>]>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export type UpdateDashboardInput = z.infer<typeof UpdateDashboardInputSchema>;
export declare const DashboardWriteOutputSchema: z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodNumber;
    definitionHash: z.ZodString;
    createdAt: z.ZodISODateTime;
    updatedAt: z.ZodISODateTime;
    editBase: z.ZodObject<{
        organizationId: z.ZodString;
        projectId: z.ZodUUID;
        dashboardId: z.ZodUUID;
        revision: z.ZodNumber;
    }, z.core.$strict>;
    warnings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        message: z.ZodString;
        severity: z.ZodEnum<{
            error: "error";
            warning: "warning";
        }>;
        line: z.ZodOptional<z.ZodNumber>;
        column: z.ZodOptional<z.ZodNumber>;
        componentId: z.ZodOptional<z.ZodString>;
        artifactPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        propPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        repairHint: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type DashboardWriteOutput = z.infer<typeof DashboardWriteOutputSchema>;
export declare const RenderDashboardInputSchema: z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodOptional<z.ZodNumber>;
    timeRange: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    }, z.core.$strict>], "kind">>;
    componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    componentTimeRanges: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>>;
    variables: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    refresh: z.ZodOptional<z.ZodBoolean>;
    includeDataStart: z.ZodOptional<z.ZodBoolean>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export type RenderDashboardInput = z.infer<typeof RenderDashboardInputSchema>;
export declare const RenderDashboardOutputSchema: z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodNumber;
    definitionHash: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    resolvedTimeRange: z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>;
    dataStart: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    document: z.ZodObject<{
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
    }, z.core.$strip>;
    requestedComponentIds: z.ZodArray<z.ZodString>;
    artifacts: z.ZodRecord<z.ZodString, z.ZodDiscriminatedUnion<[z.ZodObject<{
        status: z.ZodLiteral<"ok">;
        data: z.ZodDiscriminatedUnion<[z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"area_chart">;
            data: z.ZodObject<{
                series: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    points: z.ZodArray<z.ZodObject<{
                        x: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
                        y: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                stacked: z.ZodOptional<z.ZodBoolean>;
                interval: z.ZodOptional<z.ZodEnum<{
                    auto: "auto";
                    fixed: "fixed";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"bar_chart">;
            data: z.ZodObject<{
                series: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    points: z.ZodArray<z.ZodObject<{
                        x: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
                        y: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                stacked: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"pie_chart">;
            data: z.ZodObject<{
                slices: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    value: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                donut: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"heatmap_chart">;
            data: z.ZodObject<{
                columns: z.ZodArray<z.ZodString>;
                rows: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"gauge_chart">;
            data: z.ZodObject<{
                min: z.ZodOptional<z.ZodNumber>;
                max: z.ZodNumber;
                thresholds: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    at: z.ZodNumber;
                    tone: z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>;
                }, z.core.$strict>>>;
                value: z.ZodNumber;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodNumber>;
                thresholds: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    at: z.ZodNumber;
                    tone: z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>;
                }, z.core.$strict>>>;
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                max: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"timeseries">;
            data: z.ZodObject<{
                series: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    points: z.ZodArray<z.ZodObject<{
                        x: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
                        y: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                mode: z.ZodOptional<z.ZodEnum<{
                    area: "area";
                    bar: "bar";
                    line: "line";
                }>>;
                interval: z.ZodOptional<z.ZodEnum<{
                    auto: "auto";
                    fixed: "fixed";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"table">;
            data: z.ZodObject<{
                rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodNull, z.ZodBoolean, z.ZodNumber, z.ZodString]>>>;
                rowKinds: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                    cohort: "cohort";
                    data: "data";
                    subtotal: "subtotal";
                    total: "total";
                }>>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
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
                        where: z.ZodOptional<z.ZodArray<z.ZodType<import("../artifacts/index.js").TableDatasetFilter, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetFilter, unknown>>>>;
                        cells: z.ZodRecord<z.ZodString, z.ZodType<import("../artifacts/index.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetExpression, unknown>>>;
                        orderBy: z.ZodOptional<z.ZodString>;
                        emptyRow: z.ZodOptional<z.ZodObject<{
                            cells: z.ZodRecord<z.ZodString, z.ZodType<import("../artifacts/index.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetExpression, unknown>>>;
                            kind: z.ZodOptional<z.ZodEnum<{
                                cohort: "cohort";
                                data: "data";
                                subtotal: "subtotal";
                                total: "total";
                            }>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>;
                    rows: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        cells: z.ZodRecord<z.ZodString, z.ZodType<import("../artifacts/index.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetExpression, unknown>>>;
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
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"metric">;
            data: z.ZodObject<{
                value: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
                previous: z.ZodOptional<z.ZodObject<{
                    value: z.ZodNullable<z.ZodNumber>;
                    from: z.ZodISODateTime;
                    to: z.ZodISODateTime;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                unit: z.ZodOptional<z.ZodString>;
                compare: z.ZodOptional<z.ZodEnum<{
                    previous_period: "previous_period";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"flame_chart">;
            data: z.ZodObject<{
                items: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    parent: z.ZodOptional<z.ZodString>;
                    value: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"waterfall_chart">;
            data: z.ZodObject<{
                items: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    parent: z.ZodOptional<z.ZodString>;
                    start: z.ZodNumber;
                    duration: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"treemap_chart">;
            data: z.ZodObject<{
                items: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    parent: z.ZodOptional<z.ZodString>;
                    value: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"graph_chart">;
            data: z.ZodObject<{
                nodes: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    value: z.ZodOptional<z.ZodNumber>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
                edges: z.ZodArray<z.ZodObject<{
                    from: z.ZodString;
                    to: z.ZodString;
                    label: z.ZodOptional<z.ZodString>;
                    value: z.ZodOptional<z.ZodNumber>;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>], "type">;
        execution: z.ZodOptional<z.ZodObject<{
            spec: z.ZodObject<{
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
            }, z.core.$strict>;
            resolvedTimeRange: z.ZodObject<{
                from: z.ZodISODateTime;
                to: z.ZodISODateTime;
            }, z.core.$strict>;
            meta: z.ZodObject<{
                coverage: z.ZodObject<{
                    from: z.ZodISODateTime;
                    to: z.ZodISODateTime;
                    status: z.ZodEnum<{
                        complete: "complete";
                        partial: "partial";
                    }>;
                    reason: z.ZodOptional<z.ZodEnum<{
                        read_limit: "read_limit";
                        request_columns: "request_columns";
                        stored_range: "stored_range";
                    }>>;
                }, z.core.$strict>;
                freshness: z.ZodObject<{
                    watermark: z.ZodISODateTime;
                    openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>;
            rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                status: z.ZodLiteral<"complete">;
            }, z.core.$strict>, z.ZodObject<{
                status: z.ZodLiteral<"truncated">;
                reason: z.ZodEnum<{
                    group_limit: "group_limit";
                    recent_rows_limit: "recent_rows_limit";
                    row_limit: "row_limit";
                }>;
            }, z.core.$strict>], "status">>;
            took: z.ZodNumber;
            executionMs: z.ZodNumber;
            readRows: z.ZodOptional<z.ZodNumber>;
            readBytes: z.ZodOptional<z.ZodNumber>;
            sharedQuery: z.ZodOptional<z.ZodBoolean>;
            cachedAt: z.ZodOptional<z.ZodISODateTime>;
            sources: z.ZodOptional<z.ZodArray<z.ZodObject<{
                row: z.ZodString;
                period: z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>;
                execution: z.ZodObject<{
                    spec: z.ZodObject<{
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
                    }, z.core.$strict>;
                    resolvedTimeRange: z.ZodObject<{
                        from: z.ZodISODateTime;
                        to: z.ZodISODateTime;
                    }, z.core.$strict>;
                    meta: z.ZodObject<{
                        coverage: z.ZodObject<{
                            from: z.ZodISODateTime;
                            to: z.ZodISODateTime;
                            status: z.ZodEnum<{
                                complete: "complete";
                                partial: "partial";
                            }>;
                            reason: z.ZodOptional<z.ZodEnum<{
                                read_limit: "read_limit";
                                request_columns: "request_columns";
                                stored_range: "stored_range";
                            }>>;
                        }, z.core.$strict>;
                        freshness: z.ZodObject<{
                            watermark: z.ZodISODateTime;
                            openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strict>;
                    }, z.core.$strict>;
                    rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                        status: z.ZodLiteral<"complete">;
                    }, z.core.$strict>, z.ZodObject<{
                        status: z.ZodLiteral<"truncated">;
                        reason: z.ZodEnum<{
                            group_limit: "group_limit";
                            recent_rows_limit: "recent_rows_limit";
                            row_limit: "row_limit";
                        }>;
                    }, z.core.$strict>], "status">>;
                    took: z.ZodNumber;
                    executionMs: z.ZodNumber;
                    readRows: z.ZodOptional<z.ZodNumber>;
                    readBytes: z.ZodOptional<z.ZodNumber>;
                    sharedQuery: z.ZodOptional<z.ZodBoolean>;
                    cachedAt: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
        snapshot: z.ZodOptional<z.ZodObject<{
            day: z.ZodNullable<z.ZodISODate>;
            stale: z.ZodBoolean;
            searchedDays: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"empty">;
        execution: z.ZodObject<{
            spec: z.ZodObject<{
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
            }, z.core.$strict>;
            resolvedTimeRange: z.ZodObject<{
                from: z.ZodISODateTime;
                to: z.ZodISODateTime;
            }, z.core.$strict>;
            meta: z.ZodObject<{
                coverage: z.ZodObject<{
                    from: z.ZodISODateTime;
                    to: z.ZodISODateTime;
                    status: z.ZodEnum<{
                        complete: "complete";
                        partial: "partial";
                    }>;
                    reason: z.ZodOptional<z.ZodEnum<{
                        read_limit: "read_limit";
                        request_columns: "request_columns";
                        stored_range: "stored_range";
                    }>>;
                }, z.core.$strict>;
                freshness: z.ZodObject<{
                    watermark: z.ZodISODateTime;
                    openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>;
            rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                status: z.ZodLiteral<"complete">;
            }, z.core.$strict>, z.ZodObject<{
                status: z.ZodLiteral<"truncated">;
                reason: z.ZodEnum<{
                    group_limit: "group_limit";
                    recent_rows_limit: "recent_rows_limit";
                    row_limit: "row_limit";
                }>;
            }, z.core.$strict>], "status">>;
            took: z.ZodNumber;
            executionMs: z.ZodNumber;
            readRows: z.ZodOptional<z.ZodNumber>;
            readBytes: z.ZodOptional<z.ZodNumber>;
            sharedQuery: z.ZodOptional<z.ZodBoolean>;
            cachedAt: z.ZodOptional<z.ZodISODateTime>;
            sources: z.ZodOptional<z.ZodArray<z.ZodObject<{
                row: z.ZodString;
                period: z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>;
                execution: z.ZodObject<{
                    spec: z.ZodObject<{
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
                    }, z.core.$strict>;
                    resolvedTimeRange: z.ZodObject<{
                        from: z.ZodISODateTime;
                        to: z.ZodISODateTime;
                    }, z.core.$strict>;
                    meta: z.ZodObject<{
                        coverage: z.ZodObject<{
                            from: z.ZodISODateTime;
                            to: z.ZodISODateTime;
                            status: z.ZodEnum<{
                                complete: "complete";
                                partial: "partial";
                            }>;
                            reason: z.ZodOptional<z.ZodEnum<{
                                read_limit: "read_limit";
                                request_columns: "request_columns";
                                stored_range: "stored_range";
                            }>>;
                        }, z.core.$strict>;
                        freshness: z.ZodObject<{
                            watermark: z.ZodISODateTime;
                            openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strict>;
                    }, z.core.$strict>;
                    rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                        status: z.ZodLiteral<"complete">;
                    }, z.core.$strict>, z.ZodObject<{
                        status: z.ZodLiteral<"truncated">;
                        reason: z.ZodEnum<{
                            group_limit: "group_limit";
                            recent_rows_limit: "recent_rows_limit";
                            row_limit: "row_limit";
                        }>;
                    }, z.core.$strict>], "status">>;
                    took: z.ZodNumber;
                    executionMs: z.ZodNumber;
                    readRows: z.ZodOptional<z.ZodNumber>;
                    readBytes: z.ZodOptional<z.ZodNumber>;
                    sharedQuery: z.ZodOptional<z.ZodBoolean>;
                    cachedAt: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        snapshot: z.ZodOptional<z.ZodObject<{
            day: z.ZodNullable<z.ZodISODate>;
            stale: z.ZodBoolean;
            searchedDays: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"rejected">;
        rejection: z.ZodObject<{
            code: z.ZodEnum<{
                bucket_too_fine: "bucket_too_fine";
                field_unresolved: "field_unresolved";
                request_rule_missing: "request_rule_missing";
                time_range_too_wide: "time_range_too_wide";
                unsupported_query: "unsupported_query";
            }>;
            message: z.ZodString;
            status: z.ZodLiteral<"rejected">;
            spec: z.ZodObject<{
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
            }, z.core.$strict>;
            resolvedTimeRange: z.ZodObject<{
                from: z.ZodISODateTime;
                to: z.ZodISODateTime;
            }, z.core.$strict>;
            took: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"error">;
        code: z.ZodEnum<{
            invalid_query: "invalid_query";
            invalid_result: "invalid_result";
            read_limit: "read_limit";
            store_error: "store_error";
            timeout: "timeout";
            too_large: "too_large";
            unavailable: "unavailable";
        }>;
        reason: z.ZodOptional<z.ZodEnum<{
            configuration: "configuration";
            provisioning: "provisioning";
            setup: "setup";
            transient: "transient";
        }>>;
        message: z.ZodString;
        retryable: z.ZodBoolean;
    }, z.core.$strict>], "status">>;
    components: z.ZodArray<z.ZodObject<{
        component: z.ZodString;
        componentId: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        source: z.ZodEnum<{
            live_query: "live_query";
            static_artifact: "static_artifact";
            static_file: "static_file";
            static_props: "static_props";
        }>;
        status: z.ZodOptional<z.ZodEnum<{
            empty: "empty";
            error: "error";
            ok: "ok";
            rejected: "rejected";
        }>>;
        points: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type RenderDashboardOutput = z.infer<typeof RenderDashboardOutputSchema>;
export declare const ListDashboardRecordsInputSchema: z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodOptional<z.ZodNumber>;
    componentId: z.ZodString;
    selection: z.ZodObject<{
        category: z.ZodOptional<z.ZodString>;
        series: z.ZodOptional<z.ZodString>;
        rowId: z.ZodOptional<z.ZodString>;
        time: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    timeRange: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    }, z.core.$strict>], "kind">>;
    componentTimeRanges: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>>;
    variables: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    limit: z.ZodOptional<z.ZodNumber>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export type ListDashboardRecordsInput = z.infer<typeof ListDashboardRecordsInputSchema>;
export declare const ListDashboardRecordsOutputSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    status: z.ZodLiteral<"ok">;
    componentId: z.ZodString;
    matched: z.ZodArray<z.ZodObject<{
        field: z.ZodString;
        value: z.ZodString;
    }, z.core.$strict>>;
    records: z.ZodArray<z.ZodObject<{
        entity: z.ZodNullable<z.ZodObject<{
            kind: z.ZodLiteral<"organization">;
            id: z.ZodString;
        }, z.core.$strict>>;
        displayName: z.ZodNullable<z.ZodString>;
        timestamp: z.ZodNullable<z.ZodString>;
        fields: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>>;
    }, z.core.$strict>>;
    truncated: z.ZodBoolean;
}, z.core.$strict>, z.ZodObject<{
    status: z.ZodLiteral<"unmatched">;
    componentId: z.ZodString;
    message: z.ZodString;
}, z.core.$strict>], "status">;
export type ListDashboardRecordsOutput = z.infer<typeof ListDashboardRecordsOutputSchema>;
export declare const DeleteDashboardInputSchema: z.ZodObject<{
    id: z.ZodUUID;
    expectedRevision: z.ZodNumber;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>;
export type DeleteDashboardInput = z.infer<typeof DeleteDashboardInputSchema>;
export declare const DeleteDashboardOutputSchema: z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodNumber;
    deletedAt: z.ZodISODateTime;
}, z.core.$strict>;
export type DeleteDashboardOutput = z.infer<typeof DeleteDashboardOutputSchema>;
export declare const listDashboards: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    search: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strict>, z.ZodObject<{
    canCreate: z.ZodOptional<z.ZodBoolean>;
    templates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        version: z.ZodNumber;
        resourceKind: z.ZodLiteral<"dashboard">;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        defaults: z.ZodObject<{
            title: z.ZodString;
            timeRange: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
        }, z.core.$strict>;
        requiredPermissions: z.ZodArray<z.ZodEnum<{
            "dashboards:write": "dashboards:write";
        }>>;
    }, z.core.$strict>>>;
    dashboards: z.ZodArray<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        id: z.ZodUUID;
        slug: z.ZodString;
        title: z.ZodString;
        description: z.ZodString;
        version: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>;
        revision: z.ZodNumber;
        createdAt: z.ZodISODateTime;
        updatedAt: z.ZodISODateTime;
        capabilities: z.ZodObject<{
            update: z.ZodBoolean;
            delete: z.ZodBoolean;
        }, z.core.$strict>;
    }, z.core.$strict>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strict>, "api">;
export declare const getDashboard: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodUUID;
    includeFiles: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodObject<{
    params: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        default: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>;
    }, z.core.$strict>>>;
    functions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    origin: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"dashboard">;
        dashboardId: z.ZodUUID;
        revision: z.ZodNumber;
        definitionHash: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"template">;
        key: z.ZodString;
        version: z.ZodNumber;
        definitionHash: z.ZodString;
        resolvedInputs: z.ZodObject<{
            title: z.ZodString;
            timeRange: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
        }, z.core.$strict>;
    }, z.core.$strict>], "kind">>;
    id: z.ZodUUID;
    revision: z.ZodNumber;
    definitionHash: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    version: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>;
    source: z.ZodOptional<z.ZodString>;
    byteSize: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, "api">;
export declare const getDashboardContent: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodUUID;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodFile, "api">;
export declare const validateDashboard: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    input: z.ZodUnion<readonly [z.ZodObject<{
        source: z.ZodString;
        files: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>, z.ZodObject<{
        version: z.ZodLiteral<2>;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
    }, z.core.$strict>]>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodObject<{
    params: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        default: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>;
    }, z.core.$strict>>>;
    functions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    valid: z.ZodBoolean;
    diagnostics: z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        message: z.ZodString;
        severity: z.ZodEnum<{
            error: "error";
            warning: "warning";
        }>;
        line: z.ZodOptional<z.ZodNumber>;
        column: z.ZodOptional<z.ZodNumber>;
        componentId: z.ZodOptional<z.ZodString>;
        artifactPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        propPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        repairHint: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>, "api">;
export declare const createDashboard: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodUUID;
    input: z.ZodUnion<readonly [z.ZodObject<{
        source: z.ZodString;
        files: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>, z.ZodObject<{
        version: z.ZodLiteral<2>;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        template: z.ZodObject<{
            key: z.ZodString;
            version: z.ZodNumber;
            inputs: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                timeRange: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "kind">>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
    }, z.core.$strict>, z.ZodObject<{
        dashboard: z.ZodObject<{
            id: z.ZodUUID;
            revision: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>]>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodNumber;
    definitionHash: z.ZodString;
    createdAt: z.ZodISODateTime;
    updatedAt: z.ZodISODateTime;
    editBase: z.ZodObject<{
        organizationId: z.ZodString;
        projectId: z.ZodUUID;
        dashboardId: z.ZodUUID;
        revision: z.ZodNumber;
    }, z.core.$strict>;
    warnings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        message: z.ZodString;
        severity: z.ZodEnum<{
            error: "error";
            warning: "warning";
        }>;
        line: z.ZodOptional<z.ZodNumber>;
        column: z.ZodOptional<z.ZodNumber>;
        componentId: z.ZodOptional<z.ZodString>;
        artifactPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        propPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        repairHint: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
}, z.core.$strict>, "api">;
export declare const updateDashboard: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodUUID;
    input: z.ZodUnion<readonly [z.ZodObject<{
        source: z.ZodString;
        files: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strict>, z.ZodObject<{
        version: z.ZodLiteral<2>;
        title: z.ZodString;
        description: z.ZodString;
        source: z.ZodString;
        baseRevision: z.ZodNumber;
    }, z.core.$strict>]>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodNumber;
    definitionHash: z.ZodString;
    createdAt: z.ZodISODateTime;
    updatedAt: z.ZodISODateTime;
    editBase: z.ZodObject<{
        organizationId: z.ZodString;
        projectId: z.ZodUUID;
        dashboardId: z.ZodUUID;
        revision: z.ZodNumber;
    }, z.core.$strict>;
    warnings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        message: z.ZodString;
        severity: z.ZodEnum<{
            error: "error";
            warning: "warning";
        }>;
        line: z.ZodOptional<z.ZodNumber>;
        column: z.ZodOptional<z.ZodNumber>;
        componentId: z.ZodOptional<z.ZodString>;
        artifactPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        propPath: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
        repairHint: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
}, z.core.$strict>, "api">;
export declare const renderDashboard: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodOptional<z.ZodNumber>;
    timeRange: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    }, z.core.$strict>], "kind">>;
    componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    componentTimeRanges: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>>;
    variables: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    refresh: z.ZodOptional<z.ZodBoolean>;
    includeDataStart: z.ZodOptional<z.ZodBoolean>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodNumber;
    definitionHash: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    resolvedTimeRange: z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>;
    dataStart: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    document: z.ZodObject<{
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
    }, z.core.$strip>;
    requestedComponentIds: z.ZodArray<z.ZodString>;
    artifacts: z.ZodRecord<z.ZodString, z.ZodDiscriminatedUnion<[z.ZodObject<{
        status: z.ZodLiteral<"ok">;
        data: z.ZodDiscriminatedUnion<[z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"area_chart">;
            data: z.ZodObject<{
                series: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    points: z.ZodArray<z.ZodObject<{
                        x: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
                        y: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                stacked: z.ZodOptional<z.ZodBoolean>;
                interval: z.ZodOptional<z.ZodEnum<{
                    auto: "auto";
                    fixed: "fixed";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"bar_chart">;
            data: z.ZodObject<{
                series: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    points: z.ZodArray<z.ZodObject<{
                        x: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
                        y: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                stacked: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"pie_chart">;
            data: z.ZodObject<{
                slices: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    value: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                donut: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"heatmap_chart">;
            data: z.ZodObject<{
                columns: z.ZodArray<z.ZodString>;
                rows: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"gauge_chart">;
            data: z.ZodObject<{
                min: z.ZodOptional<z.ZodNumber>;
                max: z.ZodNumber;
                thresholds: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    at: z.ZodNumber;
                    tone: z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>;
                }, z.core.$strict>>>;
                value: z.ZodNumber;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodNumber>;
                thresholds: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    at: z.ZodNumber;
                    tone: z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>;
                }, z.core.$strict>>>;
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                max: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"timeseries">;
            data: z.ZodObject<{
                series: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    points: z.ZodArray<z.ZodObject<{
                        x: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
                        y: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
                mode: z.ZodOptional<z.ZodEnum<{
                    area: "area";
                    bar: "bar";
                    line: "line";
                }>>;
                interval: z.ZodOptional<z.ZodEnum<{
                    auto: "auto";
                    fixed: "fixed";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"table">;
            data: z.ZodObject<{
                rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodNull, z.ZodBoolean, z.ZodNumber, z.ZodString]>>>;
                rowKinds: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                    cohort: "cohort";
                    data: "data";
                    subtotal: "subtotal";
                    total: "total";
                }>>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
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
                        where: z.ZodOptional<z.ZodArray<z.ZodType<import("../artifacts/index.js").TableDatasetFilter, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetFilter, unknown>>>>;
                        cells: z.ZodRecord<z.ZodString, z.ZodType<import("../artifacts/index.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetExpression, unknown>>>;
                        orderBy: z.ZodOptional<z.ZodString>;
                        emptyRow: z.ZodOptional<z.ZodObject<{
                            cells: z.ZodRecord<z.ZodString, z.ZodType<import("../artifacts/index.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetExpression, unknown>>>;
                            kind: z.ZodOptional<z.ZodEnum<{
                                cohort: "cohort";
                                data: "data";
                                subtotal: "subtotal";
                                total: "total";
                            }>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>;
                    rows: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        cells: z.ZodRecord<z.ZodString, z.ZodType<import("../artifacts/index.js").TableDatasetExpression, unknown, z.core.$ZodTypeInternals<import("../artifacts/index.js").TableDatasetExpression, unknown>>>;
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
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"metric">;
            data: z.ZodObject<{
                value: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
                previous: z.ZodOptional<z.ZodObject<{
                    value: z.ZodNullable<z.ZodNumber>;
                    from: z.ZodISODateTime;
                    to: z.ZodISODateTime;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                unit: z.ZodOptional<z.ZodString>;
                compare: z.ZodOptional<z.ZodEnum<{
                    previous_period: "previous_period";
                }>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"flame_chart">;
            data: z.ZodObject<{
                items: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    parent: z.ZodOptional<z.ZodString>;
                    value: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"waterfall_chart">;
            data: z.ZodObject<{
                items: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    parent: z.ZodOptional<z.ZodString>;
                    start: z.ZodNumber;
                    duration: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"treemap_chart">;
            data: z.ZodObject<{
                items: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    parent: z.ZodOptional<z.ZodString>;
                    value: z.ZodNumber;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                unit: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"graph_chart">;
            data: z.ZodObject<{
                nodes: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                    value: z.ZodOptional<z.ZodNumber>;
                    detail: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>>;
                edges: z.ZodArray<z.ZodObject<{
                    from: z.ZodString;
                    to: z.ZodString;
                    label: z.ZodOptional<z.ZodString>;
                    value: z.ZodOptional<z.ZodNumber>;
                    tone: z.ZodOptional<z.ZodEnum<{
                        critical: "critical";
                        danger: "danger";
                        info: "info";
                        neutral: "neutral";
                        success: "success";
                        warning: "warning";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            view: z.ZodOptional<z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>], "type">;
        execution: z.ZodOptional<z.ZodObject<{
            spec: z.ZodObject<{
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
            }, z.core.$strict>;
            resolvedTimeRange: z.ZodObject<{
                from: z.ZodISODateTime;
                to: z.ZodISODateTime;
            }, z.core.$strict>;
            meta: z.ZodObject<{
                coverage: z.ZodObject<{
                    from: z.ZodISODateTime;
                    to: z.ZodISODateTime;
                    status: z.ZodEnum<{
                        complete: "complete";
                        partial: "partial";
                    }>;
                    reason: z.ZodOptional<z.ZodEnum<{
                        read_limit: "read_limit";
                        request_columns: "request_columns";
                        stored_range: "stored_range";
                    }>>;
                }, z.core.$strict>;
                freshness: z.ZodObject<{
                    watermark: z.ZodISODateTime;
                    openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>;
            rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                status: z.ZodLiteral<"complete">;
            }, z.core.$strict>, z.ZodObject<{
                status: z.ZodLiteral<"truncated">;
                reason: z.ZodEnum<{
                    group_limit: "group_limit";
                    recent_rows_limit: "recent_rows_limit";
                    row_limit: "row_limit";
                }>;
            }, z.core.$strict>], "status">>;
            took: z.ZodNumber;
            executionMs: z.ZodNumber;
            readRows: z.ZodOptional<z.ZodNumber>;
            readBytes: z.ZodOptional<z.ZodNumber>;
            sharedQuery: z.ZodOptional<z.ZodBoolean>;
            cachedAt: z.ZodOptional<z.ZodISODateTime>;
            sources: z.ZodOptional<z.ZodArray<z.ZodObject<{
                row: z.ZodString;
                period: z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>;
                execution: z.ZodObject<{
                    spec: z.ZodObject<{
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
                    }, z.core.$strict>;
                    resolvedTimeRange: z.ZodObject<{
                        from: z.ZodISODateTime;
                        to: z.ZodISODateTime;
                    }, z.core.$strict>;
                    meta: z.ZodObject<{
                        coverage: z.ZodObject<{
                            from: z.ZodISODateTime;
                            to: z.ZodISODateTime;
                            status: z.ZodEnum<{
                                complete: "complete";
                                partial: "partial";
                            }>;
                            reason: z.ZodOptional<z.ZodEnum<{
                                read_limit: "read_limit";
                                request_columns: "request_columns";
                                stored_range: "stored_range";
                            }>>;
                        }, z.core.$strict>;
                        freshness: z.ZodObject<{
                            watermark: z.ZodISODateTime;
                            openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strict>;
                    }, z.core.$strict>;
                    rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                        status: z.ZodLiteral<"complete">;
                    }, z.core.$strict>, z.ZodObject<{
                        status: z.ZodLiteral<"truncated">;
                        reason: z.ZodEnum<{
                            group_limit: "group_limit";
                            recent_rows_limit: "recent_rows_limit";
                            row_limit: "row_limit";
                        }>;
                    }, z.core.$strict>], "status">>;
                    took: z.ZodNumber;
                    executionMs: z.ZodNumber;
                    readRows: z.ZodOptional<z.ZodNumber>;
                    readBytes: z.ZodOptional<z.ZodNumber>;
                    sharedQuery: z.ZodOptional<z.ZodBoolean>;
                    cachedAt: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
        snapshot: z.ZodOptional<z.ZodObject<{
            day: z.ZodNullable<z.ZodISODate>;
            stale: z.ZodBoolean;
            searchedDays: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"empty">;
        execution: z.ZodObject<{
            spec: z.ZodObject<{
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
            }, z.core.$strict>;
            resolvedTimeRange: z.ZodObject<{
                from: z.ZodISODateTime;
                to: z.ZodISODateTime;
            }, z.core.$strict>;
            meta: z.ZodObject<{
                coverage: z.ZodObject<{
                    from: z.ZodISODateTime;
                    to: z.ZodISODateTime;
                    status: z.ZodEnum<{
                        complete: "complete";
                        partial: "partial";
                    }>;
                    reason: z.ZodOptional<z.ZodEnum<{
                        read_limit: "read_limit";
                        request_columns: "request_columns";
                        stored_range: "stored_range";
                    }>>;
                }, z.core.$strict>;
                freshness: z.ZodObject<{
                    watermark: z.ZodISODateTime;
                    openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>;
            rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                status: z.ZodLiteral<"complete">;
            }, z.core.$strict>, z.ZodObject<{
                status: z.ZodLiteral<"truncated">;
                reason: z.ZodEnum<{
                    group_limit: "group_limit";
                    recent_rows_limit: "recent_rows_limit";
                    row_limit: "row_limit";
                }>;
            }, z.core.$strict>], "status">>;
            took: z.ZodNumber;
            executionMs: z.ZodNumber;
            readRows: z.ZodOptional<z.ZodNumber>;
            readBytes: z.ZodOptional<z.ZodNumber>;
            sharedQuery: z.ZodOptional<z.ZodBoolean>;
            cachedAt: z.ZodOptional<z.ZodISODateTime>;
            sources: z.ZodOptional<z.ZodArray<z.ZodObject<{
                row: z.ZodString;
                period: z.ZodEnum<{
                    current: "current";
                    previous: "previous";
                }>;
                execution: z.ZodObject<{
                    spec: z.ZodObject<{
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
                    }, z.core.$strict>;
                    resolvedTimeRange: z.ZodObject<{
                        from: z.ZodISODateTime;
                        to: z.ZodISODateTime;
                    }, z.core.$strict>;
                    meta: z.ZodObject<{
                        coverage: z.ZodObject<{
                            from: z.ZodISODateTime;
                            to: z.ZodISODateTime;
                            status: z.ZodEnum<{
                                complete: "complete";
                                partial: "partial";
                            }>;
                            reason: z.ZodOptional<z.ZodEnum<{
                                read_limit: "read_limit";
                                request_columns: "request_columns";
                                stored_range: "stored_range";
                            }>>;
                        }, z.core.$strict>;
                        freshness: z.ZodObject<{
                            watermark: z.ZodISODateTime;
                            openBucketFrom: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strict>;
                    }, z.core.$strict>;
                    rowCompleteness: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                        status: z.ZodLiteral<"complete">;
                    }, z.core.$strict>, z.ZodObject<{
                        status: z.ZodLiteral<"truncated">;
                        reason: z.ZodEnum<{
                            group_limit: "group_limit";
                            recent_rows_limit: "recent_rows_limit";
                            row_limit: "row_limit";
                        }>;
                    }, z.core.$strict>], "status">>;
                    took: z.ZodNumber;
                    executionMs: z.ZodNumber;
                    readRows: z.ZodOptional<z.ZodNumber>;
                    readBytes: z.ZodOptional<z.ZodNumber>;
                    sharedQuery: z.ZodOptional<z.ZodBoolean>;
                    cachedAt: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        snapshot: z.ZodOptional<z.ZodObject<{
            day: z.ZodNullable<z.ZodISODate>;
            stale: z.ZodBoolean;
            searchedDays: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"rejected">;
        rejection: z.ZodObject<{
            code: z.ZodEnum<{
                bucket_too_fine: "bucket_too_fine";
                field_unresolved: "field_unresolved";
                request_rule_missing: "request_rule_missing";
                time_range_too_wide: "time_range_too_wide";
                unsupported_query: "unsupported_query";
            }>;
            message: z.ZodString;
            status: z.ZodLiteral<"rejected">;
            spec: z.ZodObject<{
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
            }, z.core.$strict>;
            resolvedTimeRange: z.ZodObject<{
                from: z.ZodISODateTime;
                to: z.ZodISODateTime;
            }, z.core.$strict>;
            took: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"error">;
        code: z.ZodEnum<{
            invalid_query: "invalid_query";
            invalid_result: "invalid_result";
            read_limit: "read_limit";
            store_error: "store_error";
            timeout: "timeout";
            too_large: "too_large";
            unavailable: "unavailable";
        }>;
        reason: z.ZodOptional<z.ZodEnum<{
            configuration: "configuration";
            provisioning: "provisioning";
            setup: "setup";
            transient: "transient";
        }>>;
        message: z.ZodString;
        retryable: z.ZodBoolean;
    }, z.core.$strict>], "status">>;
    components: z.ZodArray<z.ZodObject<{
        component: z.ZodString;
        componentId: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        source: z.ZodEnum<{
            live_query: "live_query";
            static_artifact: "static_artifact";
            static_file: "static_file";
            static_props: "static_props";
        }>;
        status: z.ZodOptional<z.ZodEnum<{
            empty: "empty";
            error: "error";
            ok: "ok";
            rejected: "rejected";
        }>>;
        points: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
}, z.core.$strict>, "api">;
export declare const listDashboardRecords: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodOptional<z.ZodNumber>;
    componentId: z.ZodString;
    selection: z.ZodObject<{
        category: z.ZodOptional<z.ZodString>;
        series: z.ZodOptional<z.ZodString>;
        rowId: z.ZodOptional<z.ZodString>;
        time: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    timeRange: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    }, z.core.$strict>], "kind">>;
    componentTimeRanges: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>>;
    variables: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    limit: z.ZodOptional<z.ZodNumber>;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodDiscriminatedUnion<[z.ZodObject<{
    status: z.ZodLiteral<"ok">;
    componentId: z.ZodString;
    matched: z.ZodArray<z.ZodObject<{
        field: z.ZodString;
        value: z.ZodString;
    }, z.core.$strict>>;
    records: z.ZodArray<z.ZodObject<{
        entity: z.ZodNullable<z.ZodObject<{
            kind: z.ZodLiteral<"organization">;
            id: z.ZodString;
        }, z.core.$strict>>;
        displayName: z.ZodNullable<z.ZodString>;
        timestamp: z.ZodNullable<z.ZodString>;
        fields: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>>;
    }, z.core.$strict>>;
    truncated: z.ZodBoolean;
}, z.core.$strict>, z.ZodObject<{
    status: z.ZodLiteral<"unmatched">;
    componentId: z.ZodString;
    message: z.ZodString;
}, z.core.$strict>], "status">, "api">;
export declare const deleteDashboard: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodUUID;
    expectedRevision: z.ZodNumber;
    projectId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodUUID;
    revision: z.ZodNumber;
    deletedAt: z.ZodISODateTime;
}, z.core.$strict>, "api">;
