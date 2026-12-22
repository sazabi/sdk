import { z } from "zod";
/**
 * One problem with an operation's input, at a path into that input.
 */
export type ValidationIssue = {
    path: readonly (string | number)[];
    message: string;
};
/** Every tRPC v11 error code (`TRPC_ERROR_CODE_KEY`), as data. */
export declare const TRPC_ERROR_CODES: readonly ["PARSE_ERROR", "BAD_REQUEST", "INTERNAL_SERVER_ERROR", "NOT_IMPLEMENTED", "BAD_GATEWAY", "SERVICE_UNAVAILABLE", "GATEWAY_TIMEOUT", "UNAUTHORIZED", "PAYMENT_REQUIRED", "FORBIDDEN", "NOT_FOUND", "METHOD_NOT_SUPPORTED", "TIMEOUT", "CONFLICT", "PRECONDITION_FAILED", "PAYLOAD_TOO_LARGE", "UNSUPPORTED_MEDIA_TYPE", "UNPROCESSABLE_CONTENT", "PRECONDITION_REQUIRED", "TOO_MANY_REQUESTS", "CLIENT_CLOSED_REQUEST"];
export type TrpcErrorCode = (typeof TRPC_ERROR_CODES)[number];
/** The dashboard API's answer to a refusal, exactly as it answers today. */
export type DashboardRefusalAnswer = {
    code: TrpcErrorCode;
    message?: string;
    /** Surfaced as the error's `data.detail`; absent, it has none. */
    detail?: Record<string, unknown>;
    /**
     * A plan entitlement denial, surfaced as the error's `data.entitlement`
     * exactly as the dashboard's routers surface one today (a PAYMENT_REQUIRED
     * whose cause is the denial; the dashboard's error formatter admits only
     * its own allowlisted denial shape). Absent, it has none.
     */
    entitlement?: Record<string, unknown>;
};
/** The public API's answer to a refusal, exactly as it answers today. */
export type PublicApiRefusalAnswer = {
    status: number;
    code: string;
    message?: string;
    /** The error's `data`; absent, it has none. */
    data?: Record<string, unknown>;
};
/**
 * The admin API's answer to a refusal, exactly as it answers today: the
 * status, oRPC code and message its own router answered with before the
 * route forwarded to the owner.
 */
export type AdminRefusalAnswer = {
    status: number;
    code: string;
    message?: string;
    /** The error's `data`; absent, it has none. */
    data?: Record<string, unknown>;
};
/**
 * Each front door's exact answer to a refusal, where today's answer is one
 * its table can't express: a code or status outside the table, a message, or
 * a `data` shape of its own. Keyed by the front door, as
 * `@sazabi/service-http`'s `ForwardedSurface` names it. A front door with no
 * answer here uses its table. The front doors render an answer verbatim and
 * never translate per operation; the owner, which keeps each surface's
 * behavior, writes it. Answers that differ by surface are compatibility
 * shims, to be removed.
 */
export type RefusalAnswers = {
    dashboard?: DashboardRefusalAnswer;
    public_api?: PublicApiRefusalAnswer;
    admin?: AdminRefusalAnswer;
};
/**
 * The HTTP statuses a published error may answer with, each with the tRPC
 * code the dashboard API answers it with: the code tRPC v11 itself answers
 * that status for (`getHTTPStatusCodeFromError`), so a published error has
 * one status on every front door.
 */
export declare const PUBLISHED_ERROR_TRPC_CODES: {
    readonly 400: "BAD_REQUEST";
    readonly 401: "UNAUTHORIZED";
    readonly 402: "PAYMENT_REQUIRED";
    readonly 403: "FORBIDDEN";
    readonly 404: "NOT_FOUND";
    readonly 408: "TIMEOUT";
    readonly 409: "CONFLICT";
    readonly 412: "PRECONDITION_FAILED";
    readonly 413: "PAYLOAD_TOO_LARGE";
    readonly 415: "UNSUPPORTED_MEDIA_TYPE";
    readonly 422: "UNPROCESSABLE_CONTENT";
    readonly 428: "PRECONDITION_REQUIRED";
    readonly 429: "TOO_MANY_REQUESTS";
    readonly 503: "SERVICE_UNAVAILABLE";
};
export type PublishedErrorStatus = keyof typeof PUBLISHED_ERROR_TRPC_CODES;
/**
 * The public error a refusal publishes instead of its table's answer: a
 * status, code and `data` the public API already answers with and the CLI,
 * MCP and SDKs read, which stay stable (Dan Young's shapes-only rule,
 * 2026-11-10; "make a table change once", 2026-11-11). It is one answer for
 * every front door:
 *
 * - the public API and the admin API answer `status`, `code` and `data`
 *   exactly;
 * - the dashboard API answers the tRPC code for `status`
 *   ({@link PUBLISHED_ERROR_TRPC_CODES}) with `data` as the error's
 *   `data.detail`, and a 429 or 503 whose `data` names `retryAfterSeconds`
 *   carries it as `data.retryAfterSeconds` and `Retry-After` too, as the
 *   public API does.
 *
 * The message is the refusal's own, as for any refusal. A refusal that
 * publishes an error needs no per-surface `answers` (those shims are
 * going away), and every front door ignores any it carries; one that publishes
 * none answers through each front door's table.
 */
export type PublishedRefusalError = {
    status: PublishedErrorStatus;
    code: string;
    /** The error's `data`; absent, it has none. */
    data?: Record<string, unknown>;
};
/**
 * How a refusal answers beyond its kind's table: one published error for
 * every front door, else each front door's own answer in `answers`. When
 * both are present the published error wins on every front door, so a
 * caller that adds `answers` to a refusal it was handed never splits one.
 */
type RefusalAnswering = {
    published?: PublishedRefusalError;
    answers?: RefusalAnswers;
};
/**
 * The closed set of answers a domain owner gives instead of a result
 * (https://github.com/sazabi/engineering-docs/tree/main/infrastructure/domain-owning-services, "One refusal
 * vocabulary"). Each front door maps a refusal through one table:
 * {@link REFUSAL_TRPC_CODES} for the dashboard API,
 * {@link REFUSAL_PUBLIC_API_ERRORS} for the public API, and
 * {@link REFUSAL_ADMIN_API_ERRORS} for the admin API, unless the refusal
 * publishes an error ({@link PublishedRefusalError}), which every front door
 * answers, or carries that front door's own answer in `answers`.
 * `permission` is a `@sazabi/auth` permission name; a contract cannot import
 * that package, so it travels as a string.
 */
export type Refusal = ({
    kind: "not_found";
} | {
    kind: "forbidden";
    permission: string;
} | {
    kind: "entitlement_denied";
    entitlement: string;
} | {
    kind: "conflict";
    code: string;
    detail: Record<string, string | string[]>;
} | {
    kind: "invalid";
    issues: readonly ValidationIssue[];
} | {
    kind: "unavailable";
    dependency: string;
    /**
     * How long the caller should wait before trying again, when the owner
     * knows (an outage answers with a 5-second delay). Optional
     * and additive: a reader that predates it ignores it.
     */
    retryAfterSeconds?: number;
} | {
    /**
     * A limit the caller reached (a rate, a concurrency or a spend cap):
     * 429 `TOO_MANY_REQUESTS`, which the CLI retries once after
     * `retryAfterSeconds` (whole seconds).
     */
    kind: "too_many_requests";
    retryAfterSeconds: number;
}) & RefusalAnswering;
export type RefusalKind = Refusal["kind"];
/** Parses a refusal read off the wire; the owner is the only writer. */
export declare const refusalSchema: z.ZodType<Refusal>;
/**
 * The dashboard API's table: the tRPC error code each refusal answers with.
 * Every code is a tRPC v11 `TRPC_ERROR_CODE_KEY`.
 */
export declare const REFUSAL_TRPC_CODES: {
    readonly not_found: "NOT_FOUND";
    readonly forbidden: "FORBIDDEN";
    readonly entitlement_denied: "PAYMENT_REQUIRED";
    readonly conflict: "CONFLICT";
    readonly invalid: "BAD_REQUEST";
    readonly unavailable: "SERVICE_UNAVAILABLE";
    readonly too_many_requests: "TOO_MANY_REQUESTS";
};
/**
 * The public API's table: the HTTP status and error code each refusal answers
 * with. An owner answers on the wire with this table too, so the public API
 * passes a refusal through unchanged unless it publishes an error.
 * `ENTITLEMENT_DENIED` is the entitlement 402.
 */
export declare const REFUSAL_PUBLIC_API_ERRORS: {
    readonly not_found: {
        readonly status: 404;
        readonly code: "NOT_FOUND";
    };
    readonly forbidden: {
        readonly status: 403;
        readonly code: "FORBIDDEN";
    };
    readonly entitlement_denied: {
        readonly status: 402;
        readonly code: "ENTITLEMENT_DENIED";
    };
    readonly conflict: {
        readonly status: 409;
        readonly code: "CONFLICT";
    };
    readonly invalid: {
        readonly status: 400;
        readonly code: "BAD_REQUEST";
    };
    readonly unavailable: {
        readonly status: 503;
        readonly code: "SERVICE_UNAVAILABLE";
    };
    readonly too_many_requests: {
        readonly status: 429;
        readonly code: "TOO_MANY_REQUESTS";
    };
};
/**
 * The admin API's table: the HTTP status and oRPC error code each refusal
 * answers with, in the admin API's own vocabulary. An operator is not the
 * payer, so `entitlement_denied` is the 412 the admin API already answers when
 * an organization's state does not allow an action.
 */
export declare const REFUSAL_ADMIN_API_ERRORS: {
    readonly not_found: {
        readonly status: 404;
        readonly code: "NOT_FOUND";
    };
    readonly forbidden: {
        readonly status: 403;
        readonly code: "FORBIDDEN";
    };
    readonly entitlement_denied: {
        readonly status: 412;
        readonly code: "PRECONDITION_FAILED";
    };
    readonly conflict: {
        readonly status: 409;
        readonly code: "CONFLICT";
    };
    readonly invalid: {
        readonly status: 400;
        readonly code: "BAD_REQUEST";
    };
    readonly unavailable: {
        readonly status: 503;
        readonly code: "SERVICE_UNAVAILABLE";
    };
    readonly too_many_requests: {
        readonly status: 429;
        readonly code: "TOO_MANY_REQUESTS";
    };
};
/**
 * The refusal an owner answered with, read from the error its typed client
 * threw, or null when the error is not a refusal (a transport failure, an
 * unauthenticated call, or a fault). The error's code must match the table, so
 * a stray `data` payload is never read as a refusal.
 */
export declare const readRefusal: (error: unknown) => Refusal | null;
export {};
