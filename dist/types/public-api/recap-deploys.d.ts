import type { RecapDeploy, RecapDeploys, RecapServiceDeploysSummary } from "./recaps.js";
/** Requests an hour needs on both sides of a deploy to be compared. */
export declare const RECAP_DEPLOY_IMPACT_REQUESTS = 100;
/**
 * Whether the hour after a deploy was worse than the hour before: errors up
 * a point or more, or p95 up by half or more. "After", never "caused by".
 */
export declare const recapDeployHourWorse: ({ hourBefore: before, hourAfter: after, }: Pick<RecapDeploy, "hourBefore" | "hourAfter">) => boolean;
/** What a service with no name is called wherever a recap shows services. */
export declare const RECAP_UNNAMED_SERVICE = "Unnamed service";
/**
 * A service's name as a recap shows it: logs that carry no service name are
 * one bucket, and a bare ": 629,538 requests" says nothing about it.
 */
export declare const recapServiceLabel: (service: string) => string;
/** One service's deploys in a recap's day, in the order they went out. */
export interface RecapServiceDeploys {
    service: string;
    environment: string | null;
    deploys: RecapDeploy[];
}
/** A service in an environment, as a map key. */
export declare const recapServiceKey: ({ service, environment, }: {
    service: string;
    environment: string | null;
}) => string;
/**
 * The deploys given, listed under their services in the order recaps list
 * them. The page uses it to put each listed deploy under its service; for
 * counts, first and last times and the latest version, read the summaries,
 * which are summed over every deploy of the day.
 */
export declare const recapDeploysByService: (deploys: readonly RecapDeploy[]) => RecapServiceDeploys[];
/**
 * Each service's summary over ALL of the day's deploys, in listing order.
 * The facts store this next to the capped list of deploys, so no cap on that
 * list can change a service's count, its first and last time, its latest
 * version or its rollbacks.
 */
export declare const recapServiceSummaries: (deploys: readonly RecapDeploy[]) => RecapServiceDeploysSummary[];
/**
 * The summaries a recap lists: the stored ones, or, on a recap built before
 * they were stored (which kept every deploy), summed from its deploys.
 */
export declare const recapDeployServices: (deploys: Extract<RecapDeploys, {
    available: true;
}>) => RecapServiceDeploysSummary[];
/**
 * Deploys in the day's total that no service line counts. None on a recap
 * built with summaries; on an older one whose list stopped at the oldest 500,
 * the deploys it never kept.
 */
export declare const recapUnlistedDeploys: (deploys: Extract<RecapDeploys, {
    available: true;
}>) => number;
