import { z } from "zod";
/** The most rows, groups or points a `logs.ask` or `logs.executeQuery` result carries. */
export declare const LOG_ASK_MAX_LIMIT = 5000;
/** Input for POST /logs/ask. */
export declare const AskLogsInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    question: z.ZodString;
    window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>;
    timeZone: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodNumber>;
    results: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type AskLogsInput = z.infer<typeof AskLogsInputSchema>;
/**
 * Input for POST /logs/queries/{queryId}/execute: the `queryId` (in the path)
 * of an earlier `logs.ask` answer or `logs.sql` run, whose SQL runs again.
 */
export declare const ExecuteLogQueryInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    queryId: z.ZodString;
    window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>;
}, z.core.$strict>;
export type ExecuteLogQueryInput = z.infer<typeof ExecuteLogQueryInputSchema>;
export declare const LogAskStatusSchema: z.ZodEnum<{
    error: "error";
    not_found: "not_found";
    ok: "ok";
    partial: "partial";
}>;
export type LogAskStatus = z.infer<typeof LogAskStatusSchema>;
/**
 * Why a question or query was refused as asked (with `status` `error`): one
 * of the log query's stable codes (`logQueryRejectionSchema`: the query
 * cannot run as written); `not_about_logs` the question asks nothing about
 * the project's logs, and `other_project` it asks about another project's or
 * organization's, so nothing was searched. Asking it again unchanged gets the
 * same refusal. A question no query answered is not refused: nothing was
 * found (`status` `not_found`).
 */
export declare const LOG_ASK_REJECTION_CODES: readonly [...("bucket_too_fine" | "field_unresolved" | "request_rule_missing" | "time_range_too_wide" | "unsupported_query")[], "not_about_logs", "other_project"];
export declare const LogAskRejectionSchema: z.ZodObject<{
    code: z.ZodEnum<{
        bucket_too_fine: "bucket_too_fine";
        field_unresolved: "field_unresolved";
        not_about_logs: "not_about_logs";
        other_project: "other_project";
        request_rule_missing: "request_rule_missing";
        time_range_too_wide: "time_range_too_wide";
        unsupported_query: "unsupported_query";
    }>;
    message: z.ZodString;
}, z.core.$strict>;
export type LogAskRejection = z.infer<typeof LogAskRejectionSchema>;
/** The result shapes `logs.ask` and `logs.executeQuery` return, discriminated on `kind`. */
export declare const LogAskResultsSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"sql">;
    columns: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<{
            json: "json";
            number: "number";
            string: "string";
            time: "time";
        }>;
    }, z.core.$strip>>;
    rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"search">;
    kinds: z.ZodArray<z.ZodObject<{
        message: z.ZodString;
        severity: z.ZodString;
        services: z.ZodArray<z.ZodObject<{
            service: z.ZodString;
            count: z.ZodNumber;
        }, z.core.$strip>>;
        count: z.ZodNumber;
        previousCount: z.ZodNumber;
        firstSeen: z.ZodNullable<z.ZodString>;
        firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
        lastSeen: z.ZodNullable<z.ZodString>;
        examples: z.ZodArray<z.ZodObject<{
            time: z.ZodString;
            service: z.ZodString;
            severity: z.ZodString;
            body: z.ZodString;
            attributes: z.ZodRecord<z.ZodString, z.ZodString>;
            traceId: z.ZodString;
            spanId: z.ZodString;
            fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    matched: z.ZodNullable<z.ZodNumber>;
    truncated: z.ZodBoolean;
    previousWindow: z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"rows">;
    rows: z.ZodArray<z.ZodObject<{
        time: z.ZodString;
        service: z.ZodString;
        severity: z.ZodString;
        body: z.ZodString;
        attributes: z.ZodRecord<z.ZodString, z.ZodString>;
        traceId: z.ZodString;
        spanId: z.ZodString;
        fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
    }, z.core.$strip>>;
    matched: z.ZodNullable<z.ZodNumber>;
    truncated: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    kind: z.ZodLiteral<"value">;
    measure: z.ZodString;
    value: z.ZodNullable<z.ZodNumber>;
    share: z.ZodOptional<z.ZodObject<{
        part: z.ZodNumber;
        whole: z.ZodNumber;
    }, z.core.$strip>>;
    truncated: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    kind: z.ZodLiteral<"distinct">;
    measure: z.ZodString;
    value: z.ZodNullable<z.ZodNumber>;
    truncated: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"table">;
    columns: z.ZodArray<z.ZodString>;
    measure: z.ZodString;
    groups: z.ZodArray<z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        key: z.ZodArray<z.ZodString>;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    matched: z.ZodNullable<z.ZodNumber>;
    total: z.ZodNullable<z.ZodNumber>;
    truncated: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"messages">;
    columns: z.ZodArray<z.ZodString>;
    measure: z.ZodString;
    groups: z.ZodArray<z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        key: z.ZodArray<z.ZodString>;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    matched: z.ZodNullable<z.ZodNumber>;
    total: z.ZodNullable<z.ZodNumber>;
    truncated: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"series">;
    columns: z.ZodArray<z.ZodString>;
    measure: z.ZodString;
    bucket: z.ZodString;
    points: z.ZodArray<z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        bucket: z.ZodString;
        key: z.ZodArray<z.ZodString>;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    matched: z.ZodNullable<z.ZodNumber>;
    total: z.ZodNullable<z.ZodNumber>;
    truncated: z.ZodBoolean;
}, z.core.$strip>], "kind">;
export type LogAskResults = z.infer<typeof LogAskResultsSchema>;
export declare const LogAskMetaSchema: z.ZodObject<{
    coverage: z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
        status: z.ZodEnum<{
            complete: "complete";
            partial: "partial";
        }>;
        reason: z.ZodOptional<z.ZodEnum<{
            read_limit: "read_limit";
            request_columns: "request_columns";
            stored_range: "stored_range";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type LogAskMeta = z.infer<typeof LogAskMetaSchema>;
/**
 * One planning step: its number and what was done (`submitted`, `repaired`,
 * `revised`, `rewritten`). What was wrong with a step stays on the server,
 * since it quotes query internals.
 */
export declare const LogAskAttemptSchema: z.ZodObject<{
    n: z.ZodNumber;
    action: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type LogAskAttempt = z.infer<typeof LogAskAttemptSchema>;
/** The envelope `logs.ask` and `logs.executeQuery` both return. */
export declare const LogAskEnvelopeSchema: z.ZodObject<{
    queryId: z.ZodOptional<z.ZodString>;
    parentId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        error: "error";
        not_found: "not_found";
        ok: "ok";
        partial: "partial";
    }>;
    answer: z.ZodOptional<z.ZodString>;
    explanation: z.ZodString;
    interpretedAs: z.ZodOptional<z.ZodString>;
    results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"sql">;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"search">;
        kinds: z.ZodArray<z.ZodObject<{
            message: z.ZodString;
            severity: z.ZodString;
            services: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                count: z.ZodNumber;
            }, z.core.$strip>>;
            count: z.ZodNumber;
            previousCount: z.ZodNumber;
            firstSeen: z.ZodNullable<z.ZodString>;
            firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
            lastSeen: z.ZodNullable<z.ZodString>;
            examples: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
        previousWindow: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rows">;
        rows: z.ZodArray<z.ZodObject<{
            time: z.ZodString;
            service: z.ZodString;
            severity: z.ZodString;
            body: z.ZodString;
            attributes: z.ZodRecord<z.ZodString, z.ZodString>;
            traceId: z.ZodString;
            spanId: z.ZodString;
            fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"value">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"distinct">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"table">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"messages">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"series">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        bucket: z.ZodString;
        points: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            bucket: z.ZodString;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>], "kind">>;
    window: z.ZodNullable<z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>>;
    periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
    }, z.core.$strip>>>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    meta: z.ZodNullable<z.ZodObject<{
        coverage: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            status: z.ZodEnum<{
                complete: "complete";
                partial: "partial";
            }>;
            reason: z.ZodOptional<z.ZodEnum<{
                read_limit: "read_limit";
                request_columns: "request_columns";
                stored_range: "stored_range";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rejection: z.ZodOptional<z.ZodObject<{
        code: z.ZodEnum<{
            bucket_too_fine: "bucket_too_fine";
            field_unresolved: "field_unresolved";
            not_about_logs: "not_about_logs";
            other_project: "other_project";
            request_rule_missing: "request_rule_missing";
            time_range_too_wide: "time_range_too_wide";
            unsupported_query: "unsupported_query";
        }>;
        message: z.ZodString;
    }, z.core.$strict>>;
    writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
    attempts: z.ZodArray<z.ZodObject<{
        n: z.ZodNumber;
        action: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    timings: z.ZodObject<{
        planMs: z.ZodOptional<z.ZodNumber>;
        executeMs: z.ZodNumber;
        answerMs: z.ZodOptional<z.ZodNumber>;
        totalMs: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export type LogAskEnvelope = z.infer<typeof LogAskEnvelopeSchema>;
/** Output for POST /logs/ask. */
export declare const AskLogsOutputSchema: z.ZodObject<{
    queryId: z.ZodOptional<z.ZodString>;
    parentId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        error: "error";
        not_found: "not_found";
        ok: "ok";
        partial: "partial";
    }>;
    answer: z.ZodOptional<z.ZodString>;
    explanation: z.ZodString;
    interpretedAs: z.ZodOptional<z.ZodString>;
    results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"sql">;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"search">;
        kinds: z.ZodArray<z.ZodObject<{
            message: z.ZodString;
            severity: z.ZodString;
            services: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                count: z.ZodNumber;
            }, z.core.$strip>>;
            count: z.ZodNumber;
            previousCount: z.ZodNumber;
            firstSeen: z.ZodNullable<z.ZodString>;
            firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
            lastSeen: z.ZodNullable<z.ZodString>;
            examples: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
        previousWindow: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rows">;
        rows: z.ZodArray<z.ZodObject<{
            time: z.ZodString;
            service: z.ZodString;
            severity: z.ZodString;
            body: z.ZodString;
            attributes: z.ZodRecord<z.ZodString, z.ZodString>;
            traceId: z.ZodString;
            spanId: z.ZodString;
            fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"value">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"distinct">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"table">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"messages">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"series">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        bucket: z.ZodString;
        points: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            bucket: z.ZodString;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>], "kind">>;
    window: z.ZodNullable<z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>>;
    periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
    }, z.core.$strip>>>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    meta: z.ZodNullable<z.ZodObject<{
        coverage: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            status: z.ZodEnum<{
                complete: "complete";
                partial: "partial";
            }>;
            reason: z.ZodOptional<z.ZodEnum<{
                read_limit: "read_limit";
                request_columns: "request_columns";
                stored_range: "stored_range";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rejection: z.ZodOptional<z.ZodObject<{
        code: z.ZodEnum<{
            bucket_too_fine: "bucket_too_fine";
            field_unresolved: "field_unresolved";
            not_about_logs: "not_about_logs";
            other_project: "other_project";
            request_rule_missing: "request_rule_missing";
            time_range_too_wide: "time_range_too_wide";
            unsupported_query: "unsupported_query";
        }>;
        message: z.ZodString;
    }, z.core.$strict>>;
    writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
    attempts: z.ZodArray<z.ZodObject<{
        n: z.ZodNumber;
        action: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    timings: z.ZodObject<{
        planMs: z.ZodOptional<z.ZodNumber>;
        executeMs: z.ZodNumber;
        answerMs: z.ZodOptional<z.ZodNumber>;
        totalMs: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export type AskLogsOutput = z.infer<typeof AskLogsOutputSchema>;
/** Output for POST /logs/queries/execute. */
export declare const ExecuteLogQueryOutputSchema: z.ZodObject<{
    queryId: z.ZodOptional<z.ZodString>;
    parentId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        error: "error";
        not_found: "not_found";
        ok: "ok";
        partial: "partial";
    }>;
    answer: z.ZodOptional<z.ZodString>;
    explanation: z.ZodString;
    interpretedAs: z.ZodOptional<z.ZodString>;
    results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"sql">;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"search">;
        kinds: z.ZodArray<z.ZodObject<{
            message: z.ZodString;
            severity: z.ZodString;
            services: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                count: z.ZodNumber;
            }, z.core.$strip>>;
            count: z.ZodNumber;
            previousCount: z.ZodNumber;
            firstSeen: z.ZodNullable<z.ZodString>;
            firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
            lastSeen: z.ZodNullable<z.ZodString>;
            examples: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
        previousWindow: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rows">;
        rows: z.ZodArray<z.ZodObject<{
            time: z.ZodString;
            service: z.ZodString;
            severity: z.ZodString;
            body: z.ZodString;
            attributes: z.ZodRecord<z.ZodString, z.ZodString>;
            traceId: z.ZodString;
            spanId: z.ZodString;
            fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"value">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"distinct">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"table">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"messages">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"series">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        bucket: z.ZodString;
        points: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            bucket: z.ZodString;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>], "kind">>;
    window: z.ZodNullable<z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>>;
    periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
    }, z.core.$strip>>>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    meta: z.ZodNullable<z.ZodObject<{
        coverage: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            status: z.ZodEnum<{
                complete: "complete";
                partial: "partial";
            }>;
            reason: z.ZodOptional<z.ZodEnum<{
                read_limit: "read_limit";
                request_columns: "request_columns";
                stored_range: "stored_range";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rejection: z.ZodOptional<z.ZodObject<{
        code: z.ZodEnum<{
            bucket_too_fine: "bucket_too_fine";
            field_unresolved: "field_unresolved";
            not_about_logs: "not_about_logs";
            other_project: "other_project";
            request_rule_missing: "request_rule_missing";
            time_range_too_wide: "time_range_too_wide";
            unsupported_query: "unsupported_query";
        }>;
        message: z.ZodString;
    }, z.core.$strict>>;
    writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
    attempts: z.ZodArray<z.ZodObject<{
        n: z.ZodNumber;
        action: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    timings: z.ZodObject<{
        planMs: z.ZodOptional<z.ZodNumber>;
        executeMs: z.ZodNumber;
        answerMs: z.ZodOptional<z.ZodNumber>;
        totalMs: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export type ExecuteLogQueryOutput = z.infer<typeof ExecuteLogQueryOutputSchema>;
export declare const askLogs: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    question: z.ZodString;
    window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>;
    timeZone: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodNumber>;
    results: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>, z.ZodObject<{
    queryId: z.ZodOptional<z.ZodString>;
    parentId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        error: "error";
        not_found: "not_found";
        ok: "ok";
        partial: "partial";
    }>;
    answer: z.ZodOptional<z.ZodString>;
    explanation: z.ZodString;
    interpretedAs: z.ZodOptional<z.ZodString>;
    results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"sql">;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"search">;
        kinds: z.ZodArray<z.ZodObject<{
            message: z.ZodString;
            severity: z.ZodString;
            services: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                count: z.ZodNumber;
            }, z.core.$strip>>;
            count: z.ZodNumber;
            previousCount: z.ZodNumber;
            firstSeen: z.ZodNullable<z.ZodString>;
            firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
            lastSeen: z.ZodNullable<z.ZodString>;
            examples: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
        previousWindow: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rows">;
        rows: z.ZodArray<z.ZodObject<{
            time: z.ZodString;
            service: z.ZodString;
            severity: z.ZodString;
            body: z.ZodString;
            attributes: z.ZodRecord<z.ZodString, z.ZodString>;
            traceId: z.ZodString;
            spanId: z.ZodString;
            fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"value">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"distinct">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"table">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"messages">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"series">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        bucket: z.ZodString;
        points: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            bucket: z.ZodString;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>], "kind">>;
    window: z.ZodNullable<z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>>;
    periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
    }, z.core.$strip>>>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    meta: z.ZodNullable<z.ZodObject<{
        coverage: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            status: z.ZodEnum<{
                complete: "complete";
                partial: "partial";
            }>;
            reason: z.ZodOptional<z.ZodEnum<{
                read_limit: "read_limit";
                request_columns: "request_columns";
                stored_range: "stored_range";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rejection: z.ZodOptional<z.ZodObject<{
        code: z.ZodEnum<{
            bucket_too_fine: "bucket_too_fine";
            field_unresolved: "field_unresolved";
            not_about_logs: "not_about_logs";
            other_project: "other_project";
            request_rule_missing: "request_rule_missing";
            time_range_too_wide: "time_range_too_wide";
            unsupported_query: "unsupported_query";
        }>;
        message: z.ZodString;
    }, z.core.$strict>>;
    writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
    attempts: z.ZodArray<z.ZodObject<{
        n: z.ZodNumber;
        action: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    timings: z.ZodObject<{
        planMs: z.ZodOptional<z.ZodNumber>;
        executeMs: z.ZodNumber;
        answerMs: z.ZodOptional<z.ZodNumber>;
        totalMs: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const RunLogSqlInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    sql: z.ZodString;
    window: z.ZodObject<{
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>;
}, z.core.$strict>;
export declare const runLogSql: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    sql: z.ZodString;
    window: z.ZodObject<{
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>;
}, z.core.$strict>, z.ZodObject<{
    queryId: z.ZodOptional<z.ZodString>;
    parentId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        error: "error";
        not_found: "not_found";
        ok: "ok";
        partial: "partial";
    }>;
    answer: z.ZodOptional<z.ZodString>;
    explanation: z.ZodString;
    interpretedAs: z.ZodOptional<z.ZodString>;
    results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"sql">;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"search">;
        kinds: z.ZodArray<z.ZodObject<{
            message: z.ZodString;
            severity: z.ZodString;
            services: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                count: z.ZodNumber;
            }, z.core.$strip>>;
            count: z.ZodNumber;
            previousCount: z.ZodNumber;
            firstSeen: z.ZodNullable<z.ZodString>;
            firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
            lastSeen: z.ZodNullable<z.ZodString>;
            examples: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
        previousWindow: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rows">;
        rows: z.ZodArray<z.ZodObject<{
            time: z.ZodString;
            service: z.ZodString;
            severity: z.ZodString;
            body: z.ZodString;
            attributes: z.ZodRecord<z.ZodString, z.ZodString>;
            traceId: z.ZodString;
            spanId: z.ZodString;
            fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"value">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"distinct">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"table">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"messages">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"series">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        bucket: z.ZodString;
        points: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            bucket: z.ZodString;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>], "kind">>;
    window: z.ZodNullable<z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>>;
    periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
    }, z.core.$strip>>>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    meta: z.ZodNullable<z.ZodObject<{
        coverage: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            status: z.ZodEnum<{
                complete: "complete";
                partial: "partial";
            }>;
            reason: z.ZodOptional<z.ZodEnum<{
                read_limit: "read_limit";
                request_columns: "request_columns";
                stored_range: "stored_range";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rejection: z.ZodOptional<z.ZodObject<{
        code: z.ZodEnum<{
            bucket_too_fine: "bucket_too_fine";
            field_unresolved: "field_unresolved";
            not_about_logs: "not_about_logs";
            other_project: "other_project";
            request_rule_missing: "request_rule_missing";
            time_range_too_wide: "time_range_too_wide";
            unsupported_query: "unsupported_query";
        }>;
        message: z.ZodString;
    }, z.core.$strict>>;
    writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
    attempts: z.ZodArray<z.ZodObject<{
        n: z.ZodNumber;
        action: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    timings: z.ZodObject<{
        planMs: z.ZodOptional<z.ZodNumber>;
        executeMs: z.ZodNumber;
        answerMs: z.ZodOptional<z.ZodNumber>;
        totalMs: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const executeLogQuery: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    queryId: z.ZodString;
    window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">>;
}, z.core.$strict>, z.ZodObject<{
    queryId: z.ZodOptional<z.ZodString>;
    parentId: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<{
        error: "error";
        not_found: "not_found";
        ok: "ok";
        partial: "partial";
    }>;
    answer: z.ZodOptional<z.ZodString>;
    explanation: z.ZodString;
    interpretedAs: z.ZodOptional<z.ZodString>;
    results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"sql">;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"search">;
        kinds: z.ZodArray<z.ZodObject<{
            message: z.ZodString;
            severity: z.ZodString;
            services: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                count: z.ZodNumber;
            }, z.core.$strip>>;
            count: z.ZodNumber;
            previousCount: z.ZodNumber;
            firstSeen: z.ZodNullable<z.ZodString>;
            firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
            lastSeen: z.ZodNullable<z.ZodString>;
            examples: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
        previousWindow: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rows">;
        rows: z.ZodArray<z.ZodObject<{
            time: z.ZodString;
            service: z.ZodString;
            severity: z.ZodString;
            body: z.ZodString;
            attributes: z.ZodRecord<z.ZodString, z.ZodString>;
            traceId: z.ZodString;
            spanId: z.ZodString;
            fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"value">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        share: z.ZodOptional<z.ZodObject<{
            part: z.ZodNumber;
            whole: z.ZodNumber;
        }, z.core.$strip>>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        kind: z.ZodLiteral<"distinct">;
        measure: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"table">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"messages">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        groups: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"series">;
        columns: z.ZodArray<z.ZodString>;
        measure: z.ZodString;
        bucket: z.ZodString;
        points: z.ZodArray<z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            bucket: z.ZodString;
            key: z.ZodArray<z.ZodString>;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        matched: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
        truncated: z.ZodBoolean;
    }, z.core.$strip>], "kind">>;
    window: z.ZodNullable<z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>>;
    periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
    }, z.core.$strip>>>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        columns: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<{
                json: "json";
                number: "number";
                string: "string";
                time: "time";
            }>;
        }, z.core.$strip>>;
        rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    meta: z.ZodNullable<z.ZodObject<{
        coverage: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            status: z.ZodEnum<{
                complete: "complete";
                partial: "partial";
            }>;
            reason: z.ZodOptional<z.ZodEnum<{
                read_limit: "read_limit";
                request_columns: "request_columns";
                stored_range: "stored_range";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rejection: z.ZodOptional<z.ZodObject<{
        code: z.ZodEnum<{
            bucket_too_fine: "bucket_too_fine";
            field_unresolved: "field_unresolved";
            not_about_logs: "not_about_logs";
            other_project: "other_project";
            request_rule_missing: "request_rule_missing";
            time_range_too_wide: "time_range_too_wide";
            unsupported_query: "unsupported_query";
        }>;
        message: z.ZodString;
    }, z.core.$strict>>;
    writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
    attempts: z.ZodArray<z.ZodObject<{
        n: z.ZodNumber;
        action: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    timings: z.ZodObject<{
        planMs: z.ZodOptional<z.ZodNumber>;
        executeMs: z.ZodNumber;
        answerMs: z.ZodOptional<z.ZodNumber>;
        totalMs: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
/** A stored log query as `logs.queries.list` lists it: what it asked, without its spec. */
export declare const LogQuerySummarySchema: z.ZodObject<{
    queryId: z.ZodString;
    kind: z.ZodEnum<{
        ask: "ask";
        spec: "spec";
        sql: "sql";
    }>;
    question: z.ZodNullable<z.ZodString>;
    interpretedAs: z.ZodNullable<z.ZodString>;
    window: z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>;
    parentId: z.ZodNullable<z.ZodString>;
    resultsKind: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
}, z.core.$strip>;
export type LogQuerySummary = z.infer<typeof LogQuerySummarySchema>;
/** A stored log query as `logs.queries.get` returns it: the summary and its spec. */
export declare const LogQuerySchema: z.ZodObject<{
    queryId: z.ZodString;
    kind: z.ZodEnum<{
        ask: "ask";
        spec: "spec";
        sql: "sql";
    }>;
    question: z.ZodNullable<z.ZodString>;
    interpretedAs: z.ZodNullable<z.ZodString>;
    window: z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>;
    parentId: z.ZodNullable<z.ZodString>;
    resultsKind: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    sql: z.ZodOptional<z.ZodString>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    spec: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export type LogQuery = z.infer<typeof LogQuerySchema>;
/** Input for GET /logs/queries/{queryId}. */
export declare const GetLogQueryInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    queryId: z.ZodString;
}, z.core.$strict>;
export type GetLogQueryInput = z.infer<typeof GetLogQueryInputSchema>;
export declare const GetLogQueryOutputSchema: z.ZodObject<{
    queryId: z.ZodString;
    kind: z.ZodEnum<{
        ask: "ask";
        spec: "spec";
        sql: "sql";
    }>;
    question: z.ZodNullable<z.ZodString>;
    interpretedAs: z.ZodNullable<z.ZodString>;
    window: z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>;
    parentId: z.ZodNullable<z.ZodString>;
    resultsKind: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    sql: z.ZodOptional<z.ZodString>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    spec: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export type GetLogQueryOutput = z.infer<typeof GetLogQueryOutputSchema>;
/** Input for GET /logs/queries. */
export declare const ListLogQueriesInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strict>;
export type ListLogQueriesInput = z.infer<typeof ListLogQueriesInputSchema>;
export declare const ListLogQueriesOutputSchema: z.ZodObject<{
    queries: z.ZodArray<z.ZodObject<{
        queryId: z.ZodString;
        kind: z.ZodEnum<{
            ask: "ask";
            spec: "spec";
            sql: "sql";
        }>;
        question: z.ZodNullable<z.ZodString>;
        interpretedAs: z.ZodNullable<z.ZodString>;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        parentId: z.ZodNullable<z.ZodString>;
        resultsKind: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ListLogQueriesOutput = z.infer<typeof ListLogQueriesOutputSchema>;
export declare const getLogQuery: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    queryId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    queryId: z.ZodString;
    kind: z.ZodEnum<{
        ask: "ask";
        spec: "spec";
        sql: "sql";
    }>;
    question: z.ZodNullable<z.ZodString>;
    interpretedAs: z.ZodNullable<z.ZodString>;
    window: z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
    }, z.core.$strip>;
    parentId: z.ZodNullable<z.ZodString>;
    resultsKind: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    sql: z.ZodOptional<z.ZodString>;
    statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    spec: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>, "api">;
export declare const listLogQueries: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strict>, z.ZodObject<{
    queries: z.ZodArray<z.ZodObject<{
        queryId: z.ZodString;
        kind: z.ZodEnum<{
            ask: "ask";
            spec: "spec";
            sql: "sql";
        }>;
        question: z.ZodNullable<z.ZodString>;
        interpretedAs: z.ZodNullable<z.ZodString>;
        window: z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>;
        parentId: z.ZodNullable<z.ZodString>;
        resultsKind: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        projectId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const logsContract: {
    readonly ask: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        question: z.ZodString;
        window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"absolute">;
            from: z.ZodISODateTime;
            to: z.ZodISODateTime;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"relative">;
            lookbackSeconds: z.ZodNumber;
        }, z.core.$strict>], "kind">>;
        timeZone: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodNumber>;
        results: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>, z.ZodObject<{
        queryId: z.ZodOptional<z.ZodString>;
        parentId: z.ZodOptional<z.ZodString>;
        status: z.ZodEnum<{
            error: "error";
            not_found: "not_found";
            ok: "ok";
            partial: "partial";
        }>;
        answer: z.ZodOptional<z.ZodString>;
        explanation: z.ZodString;
        interpretedAs: z.ZodOptional<z.ZodString>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
        window: z.ZodNullable<z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>>;
        periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            window: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
            results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"sql">;
                columns: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    type: z.ZodEnum<{
                        json: "json";
                        number: "number";
                        string: "string";
                        time: "time";
                    }>;
                }, z.core.$strip>>;
                rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"search">;
                kinds: z.ZodArray<z.ZodObject<{
                    message: z.ZodString;
                    severity: z.ZodString;
                    services: z.ZodArray<z.ZodObject<{
                        service: z.ZodString;
                        count: z.ZodNumber;
                    }, z.core.$strip>>;
                    count: z.ZodNumber;
                    previousCount: z.ZodNumber;
                    firstSeen: z.ZodNullable<z.ZodString>;
                    firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                    lastSeen: z.ZodNullable<z.ZodString>;
                    examples: z.ZodArray<z.ZodObject<{
                        time: z.ZodString;
                        service: z.ZodString;
                        severity: z.ZodString;
                        body: z.ZodString;
                        attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                        traceId: z.ZodString;
                        spanId: z.ZodString;
                        fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
                previousWindow: z.ZodObject<{
                    from: z.ZodString;
                    to: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rows">;
                rows: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                kind: z.ZodLiteral<"value">;
                measure: z.ZodString;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                kind: z.ZodLiteral<"distinct">;
                measure: z.ZodString;
                value: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"table">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                groups: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"messages">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                groups: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"series">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                bucket: z.ZodString;
                points: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    bucket: z.ZodString;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>], "kind">>;
        }, z.core.$strip>>>;
        statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
            sql: z.ZodString;
            window: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
            scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        meta: z.ZodNullable<z.ZodObject<{
            coverage: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
                status: z.ZodEnum<{
                    complete: "complete";
                    partial: "partial";
                }>;
                reason: z.ZodOptional<z.ZodEnum<{
                    read_limit: "read_limit";
                    request_columns: "request_columns";
                    stored_range: "stored_range";
                }>>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rejection: z.ZodOptional<z.ZodObject<{
            code: z.ZodEnum<{
                bucket_too_fine: "bucket_too_fine";
                field_unresolved: "field_unresolved";
                not_about_logs: "not_about_logs";
                other_project: "other_project";
                request_rule_missing: "request_rule_missing";
                time_range_too_wide: "time_range_too_wide";
                unsupported_query: "unsupported_query";
            }>;
            message: z.ZodString;
        }, z.core.$strict>>;
        writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
        attempts: z.ZodArray<z.ZodObject<{
            n: z.ZodNumber;
            action: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        timings: z.ZodObject<{
            planMs: z.ZodOptional<z.ZodNumber>;
            executeMs: z.ZodNumber;
            answerMs: z.ZodOptional<z.ZodNumber>;
            totalMs: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly executeQuery: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        queryId: z.ZodString;
        window: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"absolute">;
            from: z.ZodISODateTime;
            to: z.ZodISODateTime;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"relative">;
            lookbackSeconds: z.ZodNumber;
        }, z.core.$strict>], "kind">>;
    }, z.core.$strict>, z.ZodObject<{
        queryId: z.ZodOptional<z.ZodString>;
        parentId: z.ZodOptional<z.ZodString>;
        status: z.ZodEnum<{
            error: "error";
            not_found: "not_found";
            ok: "ok";
            partial: "partial";
        }>;
        answer: z.ZodOptional<z.ZodString>;
        explanation: z.ZodString;
        interpretedAs: z.ZodOptional<z.ZodString>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
        window: z.ZodNullable<z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>>;
        periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            window: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
            results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"sql">;
                columns: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    type: z.ZodEnum<{
                        json: "json";
                        number: "number";
                        string: "string";
                        time: "time";
                    }>;
                }, z.core.$strip>>;
                rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"search">;
                kinds: z.ZodArray<z.ZodObject<{
                    message: z.ZodString;
                    severity: z.ZodString;
                    services: z.ZodArray<z.ZodObject<{
                        service: z.ZodString;
                        count: z.ZodNumber;
                    }, z.core.$strip>>;
                    count: z.ZodNumber;
                    previousCount: z.ZodNumber;
                    firstSeen: z.ZodNullable<z.ZodString>;
                    firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                    lastSeen: z.ZodNullable<z.ZodString>;
                    examples: z.ZodArray<z.ZodObject<{
                        time: z.ZodString;
                        service: z.ZodString;
                        severity: z.ZodString;
                        body: z.ZodString;
                        attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                        traceId: z.ZodString;
                        spanId: z.ZodString;
                        fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
                previousWindow: z.ZodObject<{
                    from: z.ZodString;
                    to: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rows">;
                rows: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                kind: z.ZodLiteral<"value">;
                measure: z.ZodString;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                kind: z.ZodLiteral<"distinct">;
                measure: z.ZodString;
                value: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"table">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                groups: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"messages">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                groups: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"series">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                bucket: z.ZodString;
                points: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    bucket: z.ZodString;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>], "kind">>;
        }, z.core.$strip>>>;
        statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
            sql: z.ZodString;
            window: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
            scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        meta: z.ZodNullable<z.ZodObject<{
            coverage: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
                status: z.ZodEnum<{
                    complete: "complete";
                    partial: "partial";
                }>;
                reason: z.ZodOptional<z.ZodEnum<{
                    read_limit: "read_limit";
                    request_columns: "request_columns";
                    stored_range: "stored_range";
                }>>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rejection: z.ZodOptional<z.ZodObject<{
            code: z.ZodEnum<{
                bucket_too_fine: "bucket_too_fine";
                field_unresolved: "field_unresolved";
                not_about_logs: "not_about_logs";
                other_project: "other_project";
                request_rule_missing: "request_rule_missing";
                time_range_too_wide: "time_range_too_wide";
                unsupported_query: "unsupported_query";
            }>;
            message: z.ZodString;
        }, z.core.$strict>>;
        writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
        attempts: z.ZodArray<z.ZodObject<{
            n: z.ZodNumber;
            action: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        timings: z.ZodObject<{
            planMs: z.ZodOptional<z.ZodNumber>;
            executeMs: z.ZodNumber;
            answerMs: z.ZodOptional<z.ZodNumber>;
            totalMs: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly sql: import("@orpc/contract").ContractProcedure<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        sql: z.ZodString;
        window: z.ZodObject<{
            from: z.ZodISODateTime;
            to: z.ZodISODateTime;
        }, z.core.$strict>;
    }, z.core.$strict>, z.ZodObject<{
        queryId: z.ZodOptional<z.ZodString>;
        parentId: z.ZodOptional<z.ZodString>;
        status: z.ZodEnum<{
            error: "error";
            not_found: "not_found";
            ok: "ok";
            partial: "partial";
        }>;
        answer: z.ZodOptional<z.ZodString>;
        explanation: z.ZodString;
        interpretedAs: z.ZodOptional<z.ZodString>;
        results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"sql">;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"search">;
            kinds: z.ZodArray<z.ZodObject<{
                message: z.ZodString;
                severity: z.ZodString;
                services: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    count: z.ZodNumber;
                }, z.core.$strip>>;
                count: z.ZodNumber;
                previousCount: z.ZodNumber;
                firstSeen: z.ZodNullable<z.ZodString>;
                firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                lastSeen: z.ZodNullable<z.ZodString>;
                examples: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
            previousWindow: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rows">;
            rows: z.ZodArray<z.ZodObject<{
                time: z.ZodString;
                service: z.ZodString;
                severity: z.ZodString;
                body: z.ZodString;
                attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                traceId: z.ZodString;
                spanId: z.ZodString;
                fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"value">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            share: z.ZodOptional<z.ZodObject<{
                part: z.ZodNumber;
                whole: z.ZodNumber;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            kind: z.ZodLiteral<"distinct">;
            measure: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"table">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"messages">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            groups: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"series">;
            columns: z.ZodArray<z.ZodString>;
            measure: z.ZodString;
            bucket: z.ZodString;
            points: z.ZodArray<z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                bucket: z.ZodString;
                key: z.ZodArray<z.ZodString>;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            matched: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>], "kind">>;
        window: z.ZodNullable<z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
        }, z.core.$strip>>;
        periods: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            window: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
            results: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"sql">;
                columns: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    type: z.ZodEnum<{
                        json: "json";
                        number: "number";
                        string: "string";
                        time: "time";
                    }>;
                }, z.core.$strip>>;
                rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"search">;
                kinds: z.ZodArray<z.ZodObject<{
                    message: z.ZodString;
                    severity: z.ZodString;
                    services: z.ZodArray<z.ZodObject<{
                        service: z.ZodString;
                        count: z.ZodNumber;
                    }, z.core.$strip>>;
                    count: z.ZodNumber;
                    previousCount: z.ZodNumber;
                    firstSeen: z.ZodNullable<z.ZodString>;
                    firstSeenInWindow: z.ZodOptional<z.ZodBoolean>;
                    lastSeen: z.ZodNullable<z.ZodString>;
                    examples: z.ZodArray<z.ZodObject<{
                        time: z.ZodString;
                        service: z.ZodString;
                        severity: z.ZodString;
                        body: z.ZodString;
                        attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                        traceId: z.ZodString;
                        spanId: z.ZodString;
                        fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
                previousWindow: z.ZodObject<{
                    from: z.ZodString;
                    to: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rows">;
                rows: z.ZodArray<z.ZodObject<{
                    time: z.ZodString;
                    service: z.ZodString;
                    severity: z.ZodString;
                    body: z.ZodString;
                    attributes: z.ZodRecord<z.ZodString, z.ZodString>;
                    traceId: z.ZodString;
                    spanId: z.ZodString;
                    fields: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                kind: z.ZodLiteral<"value">;
                measure: z.ZodString;
                value: z.ZodNullable<z.ZodNumber>;
                share: z.ZodOptional<z.ZodObject<{
                    part: z.ZodNumber;
                    whole: z.ZodNumber;
                }, z.core.$strip>>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                kind: z.ZodLiteral<"distinct">;
                measure: z.ZodString;
                value: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"table">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                groups: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"messages">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                groups: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"series">;
                columns: z.ZodArray<z.ZodString>;
                measure: z.ZodString;
                bucket: z.ZodString;
                points: z.ZodArray<z.ZodObject<{
                    firstSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    lastSeen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    bucket: z.ZodString;
                    key: z.ZodArray<z.ZodString>;
                    value: z.ZodNullable<z.ZodNumber>;
                    share: z.ZodOptional<z.ZodObject<{
                        part: z.ZodNumber;
                        whole: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                matched: z.ZodNullable<z.ZodNumber>;
                total: z.ZodNullable<z.ZodNumber>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>], "kind">>;
        }, z.core.$strip>>>;
        statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
            sql: z.ZodString;
            window: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
            columns: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    json: "json";
                    number: "number";
                    string: "string";
                    time: "time";
                }>;
            }, z.core.$strip>>;
            rows: z.ZodArray<z.ZodArray<z.ZodUnknown>>;
            scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        meta: z.ZodNullable<z.ZodObject<{
            coverage: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
                status: z.ZodEnum<{
                    complete: "complete";
                    partial: "partial";
                }>;
                reason: z.ZodOptional<z.ZodEnum<{
                    read_limit: "read_limit";
                    request_columns: "request_columns";
                    stored_range: "stored_range";
                }>>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        scannedBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rejection: z.ZodOptional<z.ZodObject<{
            code: z.ZodEnum<{
                bucket_too_fine: "bucket_too_fine";
                field_unresolved: "field_unresolved";
                not_about_logs: "not_about_logs";
                other_project: "other_project";
                request_rule_missing: "request_rule_missing";
                time_range_too_wide: "time_range_too_wide";
                unsupported_query: "unsupported_query";
            }>;
            message: z.ZodString;
        }, z.core.$strict>>;
        writeDeclined: z.ZodOptional<z.ZodLiteral<true>>;
        attempts: z.ZodArray<z.ZodObject<{
            n: z.ZodNumber;
            action: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        timings: z.ZodObject<{
            planMs: z.ZodOptional<z.ZodNumber>;
            executeMs: z.ZodNumber;
            answerMs: z.ZodOptional<z.ZodNumber>;
            totalMs: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    readonly queries: {
        readonly get: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            projectId: z.ZodOptional<z.ZodString>;
            queryId: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            queryId: z.ZodString;
            kind: z.ZodEnum<{
                ask: "ask";
                spec: "spec";
                sql: "sql";
            }>;
            question: z.ZodNullable<z.ZodString>;
            interpretedAs: z.ZodNullable<z.ZodString>;
            window: z.ZodObject<{
                from: z.ZodString;
                to: z.ZodString;
            }, z.core.$strip>;
            parentId: z.ZodNullable<z.ZodString>;
            resultsKind: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            sql: z.ZodOptional<z.ZodString>;
            statements: z.ZodOptional<z.ZodArray<z.ZodObject<{
                sql: z.ZodString;
                window: z.ZodObject<{
                    from: z.ZodString;
                    to: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>>;
            spec: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
        readonly list: import("@orpc/contract").ContractProcedure<z.ZodObject<{
            projectId: z.ZodOptional<z.ZodString>;
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        }, z.core.$strict>, z.ZodObject<{
            queries: z.ZodArray<z.ZodObject<{
                queryId: z.ZodString;
                kind: z.ZodEnum<{
                    ask: "ask";
                    spec: "spec";
                    sql: "sql";
                }>;
                question: z.ZodNullable<z.ZodString>;
                interpretedAs: z.ZodNullable<z.ZodString>;
                window: z.ZodObject<{
                    from: z.ZodString;
                    to: z.ZodString;
                }, z.core.$strip>;
                parentId: z.ZodNullable<z.ZodString>;
                resultsKind: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                projectId: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            nextCursor: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, Record<never, never>, import("../orpc-contracts/index.js").OperationContractMetadata<"api">>;
    };
};
