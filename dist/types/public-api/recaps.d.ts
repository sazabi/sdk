import { z } from "zod";
export declare const RecapVerdictSchema: z.ZodEnum<{
    bad: "bad";
    good: "good";
    watch: "watch";
}>;
export type RecapVerdict = z.infer<typeof RecapVerdictSchema>;
export declare const RecapTrafficSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    available: z.ZodLiteral<true>;
    baselineWeeks: z.ZodNumber;
    requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
    services: z.ZodArray<z.ZodObject<{
        serviceName: z.ZodString;
        requests: z.ZodNumber;
        errors: z.ZodNumber;
        errorRate: z.ZodNullable<z.ZodNumber>;
        p95Ms: z.ZodNullable<z.ZodNumber>;
        baseline: z.ZodNullable<z.ZodObject<{
            requests: z.ZodNumber;
            errorRate: z.ZodNullable<z.ZodNumber>;
            p95Ms: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    logs: z.ZodObject<{
        total: z.ZodNumber;
        errors: z.ZodNumber;
        baseline: z.ZodNullable<z.ZodObject<{
            total: z.ZodNumber;
            errors: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    events: z.ZodArray<z.ZodObject<{
        eventName: z.ZodString;
        count: z.ZodNumber;
        errors: z.ZodNumber;
        baselineCount: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
        hour: z.ZodString;
        requests: z.ZodNumber;
        errors: z.ZodNumber;
        baselineRequests: z.ZodNullable<z.ZodNumber>;
        baselineErrors: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodObject<{
    available: z.ZodLiteral<false>;
    reason: z.ZodString;
}, z.core.$strip>], "available">;
export type RecapTraffic = z.infer<typeof RecapTrafficSchema>;
export declare const RecapShippedSchema: z.ZodObject<{
    count: z.ZodNumber;
    repositories: z.ZodArray<z.ZodObject<{
        fullName: z.ZodString;
        provider: z.ZodEnum<{
            bitbucket: "bitbucket";
            gitcafe: "gitcafe";
            github: "github";
        }>;
        branch: z.ZodString;
        count: z.ZodNumber;
        truncated: z.ZodBoolean;
        pullRequests: z.ZodArray<z.ZodObject<{
            number: z.ZodNumber;
            title: z.ZodString;
            url: z.ZodString;
            authorLogin: z.ZodNullable<z.ZodString>;
            mergedAt: z.ZodString;
            mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    unavailable: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type RecapShipped = z.infer<typeof RecapShippedSchema>;
export declare const RecapDeploySchema: z.ZodObject<{
    service: z.ZodString;
    environment: z.ZodNullable<z.ZodString>;
    version: z.ZodString;
    previousVersion: z.ZodNullable<z.ZodString>;
    deployedAt: z.ZodString;
    firstSeenAt: z.ZodNullable<z.ZodString>;
    rolloutEndAt: z.ZodNullable<z.ZodString>;
    rollback: z.ZodBoolean;
    source: z.ZodEnum<{
        both: "both";
        logs: "logs";
        recorded: "recorded";
    }>;
    commitSha: z.ZodNullable<z.ZodString>;
    url: z.ZodNullable<z.ZodString>;
    pullRequests: z.ZodArray<z.ZodObject<{
        repository: z.ZodString;
        number: z.ZodNumber;
        title: z.ZodString;
        url: z.ZodString;
    }, z.core.$strip>>;
    hourBefore: z.ZodNullable<z.ZodObject<{
        requests: z.ZodNumber;
        errorRate: z.ZodNullable<z.ZodNumber>;
        p95Ms: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    hourAfter: z.ZodNullable<z.ZodObject<{
        requests: z.ZodNumber;
        errorRate: z.ZodNullable<z.ZodNumber>;
        p95Ms: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type RecapDeploy = z.infer<typeof RecapDeploySchema>;
export declare const RecapServiceDeploysSummarySchema: z.ZodObject<{
    service: z.ZodString;
    environment: z.ZodNullable<z.ZodString>;
    count: z.ZodNumber;
    rollbacks: z.ZodNumber;
    firstDeployedAt: z.ZodString;
    flagged: z.ZodBoolean;
    latest: z.ZodObject<{
        service: z.ZodString;
        environment: z.ZodNullable<z.ZodString>;
        version: z.ZodString;
        previousVersion: z.ZodNullable<z.ZodString>;
        deployedAt: z.ZodString;
        firstSeenAt: z.ZodNullable<z.ZodString>;
        rolloutEndAt: z.ZodNullable<z.ZodString>;
        rollback: z.ZodBoolean;
        source: z.ZodEnum<{
            both: "both";
            logs: "logs";
            recorded: "recorded";
        }>;
        commitSha: z.ZodNullable<z.ZodString>;
        url: z.ZodNullable<z.ZodString>;
        pullRequests: z.ZodArray<z.ZodObject<{
            repository: z.ZodString;
            number: z.ZodNumber;
            title: z.ZodString;
            url: z.ZodString;
        }, z.core.$strip>>;
        hourBefore: z.ZodNullable<z.ZodObject<{
            requests: z.ZodNumber;
            errorRate: z.ZodNullable<z.ZodNumber>;
            p95Ms: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        hourAfter: z.ZodNullable<z.ZodObject<{
            requests: z.ZodNumber;
            errorRate: z.ZodNullable<z.ZodNumber>;
            p95Ms: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type RecapServiceDeploysSummary = z.infer<typeof RecapServiceDeploysSummarySchema>;
export declare const RecapDeploysSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    available: z.ZodLiteral<true>;
    timeZone: z.ZodString;
    count: z.ZodNumber;
    services: z.ZodOptional<z.ZodArray<z.ZodObject<{
        service: z.ZodString;
        environment: z.ZodNullable<z.ZodString>;
        count: z.ZodNumber;
        rollbacks: z.ZodNumber;
        firstDeployedAt: z.ZodString;
        flagged: z.ZodBoolean;
        latest: z.ZodObject<{
            service: z.ZodString;
            environment: z.ZodNullable<z.ZodString>;
            version: z.ZodString;
            previousVersion: z.ZodNullable<z.ZodString>;
            deployedAt: z.ZodString;
            firstSeenAt: z.ZodNullable<z.ZodString>;
            rolloutEndAt: z.ZodNullable<z.ZodString>;
            rollback: z.ZodBoolean;
            source: z.ZodEnum<{
                both: "both";
                logs: "logs";
                recorded: "recorded";
            }>;
            commitSha: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodString>;
            pullRequests: z.ZodArray<z.ZodObject<{
                repository: z.ZodString;
                number: z.ZodNumber;
                title: z.ZodString;
                url: z.ZodString;
            }, z.core.$strip>>;
            hourBefore: z.ZodNullable<z.ZodObject<{
                requests: z.ZodNumber;
                errorRate: z.ZodNullable<z.ZodNumber>;
                p95Ms: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            hourAfter: z.ZodNullable<z.ZodObject<{
                requests: z.ZodNumber;
                errorRate: z.ZodNullable<z.ZodNumber>;
                p95Ms: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    deploys: z.ZodArray<z.ZodObject<{
        service: z.ZodString;
        environment: z.ZodNullable<z.ZodString>;
        version: z.ZodString;
        previousVersion: z.ZodNullable<z.ZodString>;
        deployedAt: z.ZodString;
        firstSeenAt: z.ZodNullable<z.ZodString>;
        rolloutEndAt: z.ZodNullable<z.ZodString>;
        rollback: z.ZodBoolean;
        source: z.ZodEnum<{
            both: "both";
            logs: "logs";
            recorded: "recorded";
        }>;
        commitSha: z.ZodNullable<z.ZodString>;
        url: z.ZodNullable<z.ZodString>;
        pullRequests: z.ZodArray<z.ZodObject<{
            repository: z.ZodString;
            number: z.ZodNumber;
            title: z.ZodString;
            url: z.ZodString;
        }, z.core.$strip>>;
        hourBefore: z.ZodNullable<z.ZodObject<{
            requests: z.ZodNumber;
            errorRate: z.ZodNullable<z.ZodNumber>;
            p95Ms: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        hourAfter: z.ZodNullable<z.ZodObject<{
            requests: z.ZodNumber;
            errorRate: z.ZodNullable<z.ZodNumber>;
            p95Ms: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    unreliableServices: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    available: z.ZodLiteral<false>;
    reason: z.ZodString;
}, z.core.$strip>], "available">;
export type RecapDeploys = z.infer<typeof RecapDeploysSchema>;
export declare const RecapFactsSchema: z.ZodObject<{
    version: z.ZodLiteral<1>;
    issues: z.ZodObject<{
        opened: z.ZodObject<{
            count: z.ZodNumber;
            listed: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                severity: z.ZodEnum<{
                    critical: "critical";
                    high: "high";
                    low: "low";
                    medium: "medium";
                }>;
                categories: z.ZodArray<z.ZodString>;
                componentId: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        resolved: z.ZodObject<{
            count: z.ZodNumber;
            listed: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                severity: z.ZodEnum<{
                    critical: "critical";
                    high: "high";
                    low: "low";
                    medium: "medium";
                }>;
                categories: z.ZodArray<z.ZodString>;
                componentId: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        openAtEnd: z.ZodNumber;
    }, z.core.$strip>;
    components: z.ZodObject<{
        incidents: z.ZodArray<z.ZodObject<{
            componentId: z.ZodString;
            componentName: z.ZodString;
            severity: z.ZodEnum<{
                degraded: "degraded";
                outage: "outage";
            }>;
            minutes: z.ZodNumber;
        }, z.core.$strip>>;
        new: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    statusReports: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        kind: z.ZodEnum<{
            incident: "incident";
            maintenance: "maintenance";
        }>;
        state: z.ZodString;
        startedAt: z.ZodString;
        resolvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    incidents: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        issueId: z.ZodString;
        provider: z.ZodString;
        status: z.ZodString;
        url: z.ZodNullable<z.ZodString>;
        openedAt: z.ZodString;
    }, z.core.$strip>>;
    traffic: z.ZodDiscriminatedUnion<[z.ZodObject<{
        available: z.ZodLiteral<true>;
        baselineWeeks: z.ZodNumber;
        requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
        services: z.ZodArray<z.ZodObject<{
            serviceName: z.ZodString;
            requests: z.ZodNumber;
            errors: z.ZodNumber;
            errorRate: z.ZodNullable<z.ZodNumber>;
            p95Ms: z.ZodNullable<z.ZodNumber>;
            baseline: z.ZodNullable<z.ZodObject<{
                requests: z.ZodNumber;
                errorRate: z.ZodNullable<z.ZodNumber>;
                p95Ms: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        logs: z.ZodObject<{
            total: z.ZodNumber;
            errors: z.ZodNumber;
            baseline: z.ZodNullable<z.ZodObject<{
                total: z.ZodNumber;
                errors: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        events: z.ZodArray<z.ZodObject<{
            eventName: z.ZodString;
            count: z.ZodNumber;
            errors: z.ZodNumber;
            baselineCount: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
            hour: z.ZodString;
            requests: z.ZodNumber;
            errors: z.ZodNumber;
            baselineRequests: z.ZodNullable<z.ZodNumber>;
            baselineErrors: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>>;
    }, z.core.$strip>, z.ZodObject<{
        available: z.ZodLiteral<false>;
        reason: z.ZodString;
    }, z.core.$strip>], "available">;
    newErrors: z.ZodNullable<z.ZodObject<{
        count: z.ZodNumber;
        listed: z.ZodArray<z.ZodObject<{
            signalId: z.ZodString;
            serviceName: z.ZodNullable<z.ZodString>;
            message: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    automations: z.ZodObject<{
        runs: z.ZodNumber;
        failedCount: z.ZodNumber;
        failed: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            automationId: z.ZodString;
            automationName: z.ZodString;
            status: z.ZodEnum<{
                failed: "failed";
                timed_out: "timed_out";
            }>;
            startedAt: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    deploys: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        available: z.ZodLiteral<true>;
        timeZone: z.ZodString;
        count: z.ZodNumber;
        services: z.ZodOptional<z.ZodArray<z.ZodObject<{
            service: z.ZodString;
            environment: z.ZodNullable<z.ZodString>;
            count: z.ZodNumber;
            rollbacks: z.ZodNumber;
            firstDeployedAt: z.ZodString;
            flagged: z.ZodBoolean;
            latest: z.ZodObject<{
                service: z.ZodString;
                environment: z.ZodNullable<z.ZodString>;
                version: z.ZodString;
                previousVersion: z.ZodNullable<z.ZodString>;
                deployedAt: z.ZodString;
                firstSeenAt: z.ZodNullable<z.ZodString>;
                rolloutEndAt: z.ZodNullable<z.ZodString>;
                rollback: z.ZodBoolean;
                source: z.ZodEnum<{
                    both: "both";
                    logs: "logs";
                    recorded: "recorded";
                }>;
                commitSha: z.ZodNullable<z.ZodString>;
                url: z.ZodNullable<z.ZodString>;
                pullRequests: z.ZodArray<z.ZodObject<{
                    repository: z.ZodString;
                    number: z.ZodNumber;
                    title: z.ZodString;
                    url: z.ZodString;
                }, z.core.$strip>>;
                hourBefore: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                hourAfter: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
        }, z.core.$strip>>>;
        deploys: z.ZodArray<z.ZodObject<{
            service: z.ZodString;
            environment: z.ZodNullable<z.ZodString>;
            version: z.ZodString;
            previousVersion: z.ZodNullable<z.ZodString>;
            deployedAt: z.ZodString;
            firstSeenAt: z.ZodNullable<z.ZodString>;
            rolloutEndAt: z.ZodNullable<z.ZodString>;
            rollback: z.ZodBoolean;
            source: z.ZodEnum<{
                both: "both";
                logs: "logs";
                recorded: "recorded";
            }>;
            commitSha: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodString>;
            pullRequests: z.ZodArray<z.ZodObject<{
                repository: z.ZodString;
                number: z.ZodNumber;
                title: z.ZodString;
                url: z.ZodString;
            }, z.core.$strip>>;
            hourBefore: z.ZodNullable<z.ZodObject<{
                requests: z.ZodNumber;
                errorRate: z.ZodNullable<z.ZodNumber>;
                p95Ms: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            hourAfter: z.ZodNullable<z.ZodObject<{
                requests: z.ZodNumber;
                errorRate: z.ZodNullable<z.ZodNumber>;
                p95Ms: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        unreliableServices: z.ZodArray<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        available: z.ZodLiteral<false>;
        reason: z.ZodString;
    }, z.core.$strip>], "available">>;
    shipped: z.ZodOptional<z.ZodObject<{
        count: z.ZodNumber;
        repositories: z.ZodArray<z.ZodObject<{
            fullName: z.ZodString;
            provider: z.ZodEnum<{
                bitbucket: "bitbucket";
                gitcafe: "gitcafe";
                github: "github";
            }>;
            branch: z.ZodString;
            count: z.ZodNumber;
            truncated: z.ZodBoolean;
            pullRequests: z.ZodArray<z.ZodObject<{
                number: z.ZodNumber;
                title: z.ZodString;
                url: z.ZodString;
                authorLogin: z.ZodNullable<z.ZodString>;
                mergedAt: z.ZodString;
                mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        unavailable: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
    sazabi: z.ZodObject<{
        issuesResolved: z.ZodNumber;
        pullRequestsOpened: z.ZodNumber;
        pullRequestsMerged: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export type RecapFacts = z.infer<typeof RecapFactsSchema>;
export declare const RecapSummarySchema: z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodString;
    date: z.ZodString;
    timeZone: z.ZodString;
    windowStart: z.ZodString;
    windowEnd: z.ZodString;
    verdict: z.ZodEnum<{
        bad: "bad";
        good: "good";
        watch: "watch";
    }>;
    quiet: z.ZodBoolean;
    headline: z.ZodString;
    sentAt: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
}, z.core.$strip>;
export type RecapSummary = z.infer<typeof RecapSummarySchema>;
export declare const RecapSchema: z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodString;
    date: z.ZodString;
    timeZone: z.ZodString;
    windowStart: z.ZodString;
    windowEnd: z.ZodString;
    verdict: z.ZodEnum<{
        bad: "bad";
        good: "good";
        watch: "watch";
    }>;
    quiet: z.ZodBoolean;
    headline: z.ZodString;
    sentAt: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    facts: z.ZodObject<{
        version: z.ZodLiteral<1>;
        issues: z.ZodObject<{
            opened: z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    severity: z.ZodEnum<{
                        critical: "critical";
                        high: "high";
                        low: "low";
                        medium: "medium";
                    }>;
                    categories: z.ZodArray<z.ZodString>;
                    componentId: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            resolved: z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    severity: z.ZodEnum<{
                        critical: "critical";
                        high: "high";
                        low: "low";
                        medium: "medium";
                    }>;
                    categories: z.ZodArray<z.ZodString>;
                    componentId: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            openAtEnd: z.ZodNumber;
        }, z.core.$strip>;
        components: z.ZodObject<{
            incidents: z.ZodArray<z.ZodObject<{
                componentId: z.ZodString;
                componentName: z.ZodString;
                severity: z.ZodEnum<{
                    degraded: "degraded";
                    outage: "outage";
                }>;
                minutes: z.ZodNumber;
            }, z.core.$strip>>;
            new: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        statusReports: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            kind: z.ZodEnum<{
                incident: "incident";
                maintenance: "maintenance";
            }>;
            state: z.ZodString;
            startedAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        incidents: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            issueId: z.ZodString;
            provider: z.ZodString;
            status: z.ZodString;
            url: z.ZodNullable<z.ZodString>;
            openedAt: z.ZodString;
        }, z.core.$strip>>;
        traffic: z.ZodDiscriminatedUnion<[z.ZodObject<{
            available: z.ZodLiteral<true>;
            baselineWeeks: z.ZodNumber;
            requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
            services: z.ZodArray<z.ZodObject<{
                serviceName: z.ZodString;
                requests: z.ZodNumber;
                errors: z.ZodNumber;
                errorRate: z.ZodNullable<z.ZodNumber>;
                p95Ms: z.ZodNullable<z.ZodNumber>;
                baseline: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            logs: z.ZodObject<{
                total: z.ZodNumber;
                errors: z.ZodNumber;
                baseline: z.ZodNullable<z.ZodObject<{
                    total: z.ZodNumber;
                    errors: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            events: z.ZodArray<z.ZodObject<{
                eventName: z.ZodString;
                count: z.ZodNumber;
                errors: z.ZodNumber;
                baselineCount: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
                hour: z.ZodString;
                requests: z.ZodNumber;
                errors: z.ZodNumber;
                baselineRequests: z.ZodNullable<z.ZodNumber>;
                baselineErrors: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>>;
        }, z.core.$strip>, z.ZodObject<{
            available: z.ZodLiteral<false>;
            reason: z.ZodString;
        }, z.core.$strip>], "available">;
        newErrors: z.ZodNullable<z.ZodObject<{
            count: z.ZodNumber;
            listed: z.ZodArray<z.ZodObject<{
                signalId: z.ZodString;
                serviceName: z.ZodNullable<z.ZodString>;
                message: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        automations: z.ZodObject<{
            runs: z.ZodNumber;
            failedCount: z.ZodNumber;
            failed: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                automationId: z.ZodString;
                automationName: z.ZodString;
                status: z.ZodEnum<{
                    failed: "failed";
                    timed_out: "timed_out";
                }>;
                startedAt: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        deploys: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            available: z.ZodLiteral<true>;
            timeZone: z.ZodString;
            count: z.ZodNumber;
            services: z.ZodOptional<z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                environment: z.ZodNullable<z.ZodString>;
                count: z.ZodNumber;
                rollbacks: z.ZodNumber;
                firstDeployedAt: z.ZodString;
                flagged: z.ZodBoolean;
                latest: z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    version: z.ZodString;
                    previousVersion: z.ZodNullable<z.ZodString>;
                    deployedAt: z.ZodString;
                    firstSeenAt: z.ZodNullable<z.ZodString>;
                    rolloutEndAt: z.ZodNullable<z.ZodString>;
                    rollback: z.ZodBoolean;
                    source: z.ZodEnum<{
                        both: "both";
                        logs: "logs";
                        recorded: "recorded";
                    }>;
                    commitSha: z.ZodNullable<z.ZodString>;
                    url: z.ZodNullable<z.ZodString>;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        repository: z.ZodString;
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                    }, z.core.$strip>>;
                    hourBefore: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                    hourAfter: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>>>;
            deploys: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                environment: z.ZodNullable<z.ZodString>;
                version: z.ZodString;
                previousVersion: z.ZodNullable<z.ZodString>;
                deployedAt: z.ZodString;
                firstSeenAt: z.ZodNullable<z.ZodString>;
                rolloutEndAt: z.ZodNullable<z.ZodString>;
                rollback: z.ZodBoolean;
                source: z.ZodEnum<{
                    both: "both";
                    logs: "logs";
                    recorded: "recorded";
                }>;
                commitSha: z.ZodNullable<z.ZodString>;
                url: z.ZodNullable<z.ZodString>;
                pullRequests: z.ZodArray<z.ZodObject<{
                    repository: z.ZodString;
                    number: z.ZodNumber;
                    title: z.ZodString;
                    url: z.ZodString;
                }, z.core.$strip>>;
                hourBefore: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                hourAfter: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            unreliableServices: z.ZodArray<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            available: z.ZodLiteral<false>;
            reason: z.ZodString;
        }, z.core.$strip>], "available">>;
        shipped: z.ZodOptional<z.ZodObject<{
            count: z.ZodNumber;
            repositories: z.ZodArray<z.ZodObject<{
                fullName: z.ZodString;
                provider: z.ZodEnum<{
                    bitbucket: "bitbucket";
                    gitcafe: "gitcafe";
                    github: "github";
                }>;
                branch: z.ZodString;
                count: z.ZodNumber;
                truncated: z.ZodBoolean;
                pullRequests: z.ZodArray<z.ZodObject<{
                    number: z.ZodNumber;
                    title: z.ZodString;
                    url: z.ZodString;
                    authorLogin: z.ZodNullable<z.ZodString>;
                    mergedAt: z.ZodString;
                    mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            unavailable: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>;
        sazabi: z.ZodObject<{
            issuesResolved: z.ZodNumber;
            pullRequestsOpened: z.ZodNumber;
            pullRequestsMerged: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>;
    reasons: z.ZodArray<z.ZodString>;
    text: z.ZodString;
    mdx: z.ZodNullable<z.ZodString>;
    mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
}, z.core.$strip>;
export type Recap = z.infer<typeof RecapSchema>;
export declare const ListRecapsInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type ListRecapsInput = z.infer<typeof ListRecapsInputSchema>;
export declare const ListRecapsOutputSchema: z.ZodObject<{
    recaps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
        date: z.ZodString;
        timeZone: z.ZodString;
        windowStart: z.ZodString;
        windowEnd: z.ZodString;
        verdict: z.ZodEnum<{
            bad: "bad";
            good: "good";
            watch: "watch";
        }>;
        quiet: z.ZodBoolean;
        headline: z.ZodString;
        sentAt: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ListRecapsOutput = z.infer<typeof ListRecapsOutputSchema>;
export declare const GetRecapInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    date: z.ZodString;
}, z.core.$strip>;
export type GetRecapInput = z.infer<typeof GetRecapInputSchema>;
/**
 * A chart of a recap's document as a live query over the recap's day
 * (docs/design/app/daily-recaps-v2, "Open live"): what a dashboard panel
 * saved from the chart runs.
 */
export declare const RecapLiveChartSchema: z.ZodObject<{
    artifact: z.ZodObject<{
        version: z.ZodLiteral<2>;
        type: z.ZodLiteral<"timeseries">;
        query: z.ZodObject<{
            version: z.ZodLiteral<2>;
            predicate: z.ZodType<import("../log-query/index.js").PredicateTree<{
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
            }>, unknown, z.core.$ZodTypeInternals<import("../log-query/index.js").PredicateTree<{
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
                numerator: z.ZodType<import("../log-query/index.js").PredicateTree<{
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
                }>, unknown, z.core.$ZodTypeInternals<import("../log-query/index.js").PredicateTree<{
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
        view: z.ZodObject<{
            title: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
    timeRange: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"absolute">;
        from: z.ZodISODateTime;
        to: z.ZodISODateTime;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"relative">;
        lookbackSeconds: z.ZodNumber;
    }, z.core.$strict>], "kind">;
}, z.core.$strip>;
export type RecapLiveChart = z.infer<typeof RecapLiveChartSchema>;
export declare const GetRecapOutputSchema: z.ZodObject<{
    recap: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
        date: z.ZodString;
        timeZone: z.ZodString;
        windowStart: z.ZodString;
        windowEnd: z.ZodString;
        verdict: z.ZodEnum<{
            bad: "bad";
            good: "good";
            watch: "watch";
        }>;
        quiet: z.ZodBoolean;
        headline: z.ZodString;
        sentAt: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        facts: z.ZodObject<{
            version: z.ZodLiteral<1>;
            issues: z.ZodObject<{
                opened: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                resolved: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                openAtEnd: z.ZodNumber;
            }, z.core.$strip>;
            components: z.ZodObject<{
                incidents: z.ZodArray<z.ZodObject<{
                    componentId: z.ZodString;
                    componentName: z.ZodString;
                    severity: z.ZodEnum<{
                        degraded: "degraded";
                        outage: "outage";
                    }>;
                    minutes: z.ZodNumber;
                }, z.core.$strip>>;
                new: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            statusReports: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                kind: z.ZodEnum<{
                    incident: "incident";
                    maintenance: "maintenance";
                }>;
                state: z.ZodString;
                startedAt: z.ZodString;
                resolvedAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            incidents: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                issueId: z.ZodString;
                provider: z.ZodString;
                status: z.ZodString;
                url: z.ZodNullable<z.ZodString>;
                openedAt: z.ZodString;
            }, z.core.$strip>>;
            traffic: z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                baselineWeeks: z.ZodNumber;
                requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
                services: z.ZodArray<z.ZodObject<{
                    serviceName: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                    baseline: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                logs: z.ZodObject<{
                    total: z.ZodNumber;
                    errors: z.ZodNumber;
                    baseline: z.ZodNullable<z.ZodObject<{
                        total: z.ZodNumber;
                        errors: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                events: z.ZodArray<z.ZodObject<{
                    eventName: z.ZodString;
                    count: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineCount: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    hour: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineRequests: z.ZodNullable<z.ZodNumber>;
                    baselineErrors: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">;
            newErrors: z.ZodNullable<z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    signalId: z.ZodString;
                    serviceName: z.ZodNullable<z.ZodString>;
                    message: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            automations: z.ZodObject<{
                runs: z.ZodNumber;
                failedCount: z.ZodNumber;
                failed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    automationId: z.ZodString;
                    automationName: z.ZodString;
                    status: z.ZodEnum<{
                        failed: "failed";
                        timed_out: "timed_out";
                    }>;
                    startedAt: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            deploys: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                timeZone: z.ZodString;
                count: z.ZodNumber;
                services: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    count: z.ZodNumber;
                    rollbacks: z.ZodNumber;
                    firstDeployedAt: z.ZodString;
                    flagged: z.ZodBoolean;
                    latest: z.ZodObject<{
                        service: z.ZodString;
                        environment: z.ZodNullable<z.ZodString>;
                        version: z.ZodString;
                        previousVersion: z.ZodNullable<z.ZodString>;
                        deployedAt: z.ZodString;
                        firstSeenAt: z.ZodNullable<z.ZodString>;
                        rolloutEndAt: z.ZodNullable<z.ZodString>;
                        rollback: z.ZodBoolean;
                        source: z.ZodEnum<{
                            both: "both";
                            logs: "logs";
                            recorded: "recorded";
                        }>;
                        commitSha: z.ZodNullable<z.ZodString>;
                        url: z.ZodNullable<z.ZodString>;
                        pullRequests: z.ZodArray<z.ZodObject<{
                            repository: z.ZodString;
                            number: z.ZodNumber;
                            title: z.ZodString;
                            url: z.ZodString;
                        }, z.core.$strip>>;
                        hourBefore: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                        hourAfter: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                }, z.core.$strip>>>;
                deploys: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    version: z.ZodString;
                    previousVersion: z.ZodNullable<z.ZodString>;
                    deployedAt: z.ZodString;
                    firstSeenAt: z.ZodNullable<z.ZodString>;
                    rolloutEndAt: z.ZodNullable<z.ZodString>;
                    rollback: z.ZodBoolean;
                    source: z.ZodEnum<{
                        both: "both";
                        logs: "logs";
                        recorded: "recorded";
                    }>;
                    commitSha: z.ZodNullable<z.ZodString>;
                    url: z.ZodNullable<z.ZodString>;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        repository: z.ZodString;
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                    }, z.core.$strip>>;
                    hourBefore: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                    hourAfter: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unreliableServices: z.ZodArray<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">>;
            shipped: z.ZodOptional<z.ZodObject<{
                count: z.ZodNumber;
                repositories: z.ZodArray<z.ZodObject<{
                    fullName: z.ZodString;
                    provider: z.ZodEnum<{
                        bitbucket: "bitbucket";
                        gitcafe: "gitcafe";
                        github: "github";
                    }>;
                    branch: z.ZodString;
                    count: z.ZodNumber;
                    truncated: z.ZodBoolean;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                        authorLogin: z.ZodNullable<z.ZodString>;
                        mergedAt: z.ZodString;
                        mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unavailable: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
            sazabi: z.ZodObject<{
                issuesResolved: z.ZodNumber;
                pullRequestsOpened: z.ZodNumber;
                pullRequestsMerged: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>;
        reasons: z.ZodArray<z.ZodString>;
        text: z.ZodString;
        mdx: z.ZodNullable<z.ZodString>;
        mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
    }, z.core.$strip>;
    liveCharts: z.ZodRecord<z.ZodString, z.ZodObject<{
        artifact: z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"timeseries">;
            query: z.ZodObject<{
                version: z.ZodLiteral<2>;
                predicate: z.ZodType<import("../log-query/index.js").PredicateTree<{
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
                }>, unknown, z.core.$ZodTypeInternals<import("../log-query/index.js").PredicateTree<{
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
                    numerator: z.ZodType<import("../log-query/index.js").PredicateTree<{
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
                    }>, unknown, z.core.$ZodTypeInternals<import("../log-query/index.js").PredicateTree<{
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
            view: z.ZodObject<{
                title: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        timeRange: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"absolute">;
            from: z.ZodISODateTime;
            to: z.ZodISODateTime;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"relative">;
            lookbackSeconds: z.ZodNumber;
        }, z.core.$strict>], "kind">;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GetRecapOutput = z.infer<typeof GetRecapOutputSchema>;
export declare const RecapPreviewSchema: z.ZodObject<{
    projectId: z.ZodString;
    date: z.ZodString;
    timeZone: z.ZodString;
    windowStart: z.ZodString;
    windowEnd: z.ZodString;
    verdict: z.ZodEnum<{
        bad: "bad";
        good: "good";
        watch: "watch";
    }>;
    quiet: z.ZodBoolean;
    headline: z.ZodString;
    facts: z.ZodObject<{
        version: z.ZodLiteral<1>;
        issues: z.ZodObject<{
            opened: z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    severity: z.ZodEnum<{
                        critical: "critical";
                        high: "high";
                        low: "low";
                        medium: "medium";
                    }>;
                    categories: z.ZodArray<z.ZodString>;
                    componentId: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            resolved: z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    severity: z.ZodEnum<{
                        critical: "critical";
                        high: "high";
                        low: "low";
                        medium: "medium";
                    }>;
                    categories: z.ZodArray<z.ZodString>;
                    componentId: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            openAtEnd: z.ZodNumber;
        }, z.core.$strip>;
        components: z.ZodObject<{
            incidents: z.ZodArray<z.ZodObject<{
                componentId: z.ZodString;
                componentName: z.ZodString;
                severity: z.ZodEnum<{
                    degraded: "degraded";
                    outage: "outage";
                }>;
                minutes: z.ZodNumber;
            }, z.core.$strip>>;
            new: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        statusReports: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            kind: z.ZodEnum<{
                incident: "incident";
                maintenance: "maintenance";
            }>;
            state: z.ZodString;
            startedAt: z.ZodString;
            resolvedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        incidents: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            issueId: z.ZodString;
            provider: z.ZodString;
            status: z.ZodString;
            url: z.ZodNullable<z.ZodString>;
            openedAt: z.ZodString;
        }, z.core.$strip>>;
        traffic: z.ZodDiscriminatedUnion<[z.ZodObject<{
            available: z.ZodLiteral<true>;
            baselineWeeks: z.ZodNumber;
            requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
            services: z.ZodArray<z.ZodObject<{
                serviceName: z.ZodString;
                requests: z.ZodNumber;
                errors: z.ZodNumber;
                errorRate: z.ZodNullable<z.ZodNumber>;
                p95Ms: z.ZodNullable<z.ZodNumber>;
                baseline: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            logs: z.ZodObject<{
                total: z.ZodNumber;
                errors: z.ZodNumber;
                baseline: z.ZodNullable<z.ZodObject<{
                    total: z.ZodNumber;
                    errors: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            events: z.ZodArray<z.ZodObject<{
                eventName: z.ZodString;
                count: z.ZodNumber;
                errors: z.ZodNumber;
                baselineCount: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
                hour: z.ZodString;
                requests: z.ZodNumber;
                errors: z.ZodNumber;
                baselineRequests: z.ZodNullable<z.ZodNumber>;
                baselineErrors: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>>;
        }, z.core.$strip>, z.ZodObject<{
            available: z.ZodLiteral<false>;
            reason: z.ZodString;
        }, z.core.$strip>], "available">;
        newErrors: z.ZodNullable<z.ZodObject<{
            count: z.ZodNumber;
            listed: z.ZodArray<z.ZodObject<{
                signalId: z.ZodString;
                serviceName: z.ZodNullable<z.ZodString>;
                message: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        automations: z.ZodObject<{
            runs: z.ZodNumber;
            failedCount: z.ZodNumber;
            failed: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                automationId: z.ZodString;
                automationName: z.ZodString;
                status: z.ZodEnum<{
                    failed: "failed";
                    timed_out: "timed_out";
                }>;
                startedAt: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        deploys: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            available: z.ZodLiteral<true>;
            timeZone: z.ZodString;
            count: z.ZodNumber;
            services: z.ZodOptional<z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                environment: z.ZodNullable<z.ZodString>;
                count: z.ZodNumber;
                rollbacks: z.ZodNumber;
                firstDeployedAt: z.ZodString;
                flagged: z.ZodBoolean;
                latest: z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    version: z.ZodString;
                    previousVersion: z.ZodNullable<z.ZodString>;
                    deployedAt: z.ZodString;
                    firstSeenAt: z.ZodNullable<z.ZodString>;
                    rolloutEndAt: z.ZodNullable<z.ZodString>;
                    rollback: z.ZodBoolean;
                    source: z.ZodEnum<{
                        both: "both";
                        logs: "logs";
                        recorded: "recorded";
                    }>;
                    commitSha: z.ZodNullable<z.ZodString>;
                    url: z.ZodNullable<z.ZodString>;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        repository: z.ZodString;
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                    }, z.core.$strip>>;
                    hourBefore: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                    hourAfter: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>>>;
            deploys: z.ZodArray<z.ZodObject<{
                service: z.ZodString;
                environment: z.ZodNullable<z.ZodString>;
                version: z.ZodString;
                previousVersion: z.ZodNullable<z.ZodString>;
                deployedAt: z.ZodString;
                firstSeenAt: z.ZodNullable<z.ZodString>;
                rolloutEndAt: z.ZodNullable<z.ZodString>;
                rollback: z.ZodBoolean;
                source: z.ZodEnum<{
                    both: "both";
                    logs: "logs";
                    recorded: "recorded";
                }>;
                commitSha: z.ZodNullable<z.ZodString>;
                url: z.ZodNullable<z.ZodString>;
                pullRequests: z.ZodArray<z.ZodObject<{
                    repository: z.ZodString;
                    number: z.ZodNumber;
                    title: z.ZodString;
                    url: z.ZodString;
                }, z.core.$strip>>;
                hourBefore: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                hourAfter: z.ZodNullable<z.ZodObject<{
                    requests: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            unreliableServices: z.ZodArray<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            available: z.ZodLiteral<false>;
            reason: z.ZodString;
        }, z.core.$strip>], "available">>;
        shipped: z.ZodOptional<z.ZodObject<{
            count: z.ZodNumber;
            repositories: z.ZodArray<z.ZodObject<{
                fullName: z.ZodString;
                provider: z.ZodEnum<{
                    bitbucket: "bitbucket";
                    gitcafe: "gitcafe";
                    github: "github";
                }>;
                branch: z.ZodString;
                count: z.ZodNumber;
                truncated: z.ZodBoolean;
                pullRequests: z.ZodArray<z.ZodObject<{
                    number: z.ZodNumber;
                    title: z.ZodString;
                    url: z.ZodString;
                    authorLogin: z.ZodNullable<z.ZodString>;
                    mergedAt: z.ZodString;
                    mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            unavailable: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>;
        sazabi: z.ZodObject<{
            issuesResolved: z.ZodNumber;
            pullRequestsOpened: z.ZodNumber;
            pullRequestsMerged: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>;
    reasons: z.ZodArray<z.ZodString>;
    text: z.ZodString;
    mdx: z.ZodNullable<z.ZodString>;
    mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
}, z.core.$strip>;
export type RecapPreview = z.infer<typeof RecapPreviewSchema>;
export declare const RenderRecapInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type RenderRecapInput = z.infer<typeof RenderRecapInputSchema>;
export declare const RenderRecapOutputSchema: z.ZodObject<{
    recap: z.ZodObject<{
        projectId: z.ZodString;
        date: z.ZodString;
        timeZone: z.ZodString;
        windowStart: z.ZodString;
        windowEnd: z.ZodString;
        verdict: z.ZodEnum<{
            bad: "bad";
            good: "good";
            watch: "watch";
        }>;
        quiet: z.ZodBoolean;
        headline: z.ZodString;
        facts: z.ZodObject<{
            version: z.ZodLiteral<1>;
            issues: z.ZodObject<{
                opened: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                resolved: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                openAtEnd: z.ZodNumber;
            }, z.core.$strip>;
            components: z.ZodObject<{
                incidents: z.ZodArray<z.ZodObject<{
                    componentId: z.ZodString;
                    componentName: z.ZodString;
                    severity: z.ZodEnum<{
                        degraded: "degraded";
                        outage: "outage";
                    }>;
                    minutes: z.ZodNumber;
                }, z.core.$strip>>;
                new: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            statusReports: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                kind: z.ZodEnum<{
                    incident: "incident";
                    maintenance: "maintenance";
                }>;
                state: z.ZodString;
                startedAt: z.ZodString;
                resolvedAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            incidents: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                issueId: z.ZodString;
                provider: z.ZodString;
                status: z.ZodString;
                url: z.ZodNullable<z.ZodString>;
                openedAt: z.ZodString;
            }, z.core.$strip>>;
            traffic: z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                baselineWeeks: z.ZodNumber;
                requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
                services: z.ZodArray<z.ZodObject<{
                    serviceName: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                    baseline: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                logs: z.ZodObject<{
                    total: z.ZodNumber;
                    errors: z.ZodNumber;
                    baseline: z.ZodNullable<z.ZodObject<{
                        total: z.ZodNumber;
                        errors: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                events: z.ZodArray<z.ZodObject<{
                    eventName: z.ZodString;
                    count: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineCount: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    hour: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineRequests: z.ZodNullable<z.ZodNumber>;
                    baselineErrors: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">;
            newErrors: z.ZodNullable<z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    signalId: z.ZodString;
                    serviceName: z.ZodNullable<z.ZodString>;
                    message: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            automations: z.ZodObject<{
                runs: z.ZodNumber;
                failedCount: z.ZodNumber;
                failed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    automationId: z.ZodString;
                    automationName: z.ZodString;
                    status: z.ZodEnum<{
                        failed: "failed";
                        timed_out: "timed_out";
                    }>;
                    startedAt: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            deploys: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                timeZone: z.ZodString;
                count: z.ZodNumber;
                services: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    count: z.ZodNumber;
                    rollbacks: z.ZodNumber;
                    firstDeployedAt: z.ZodString;
                    flagged: z.ZodBoolean;
                    latest: z.ZodObject<{
                        service: z.ZodString;
                        environment: z.ZodNullable<z.ZodString>;
                        version: z.ZodString;
                        previousVersion: z.ZodNullable<z.ZodString>;
                        deployedAt: z.ZodString;
                        firstSeenAt: z.ZodNullable<z.ZodString>;
                        rolloutEndAt: z.ZodNullable<z.ZodString>;
                        rollback: z.ZodBoolean;
                        source: z.ZodEnum<{
                            both: "both";
                            logs: "logs";
                            recorded: "recorded";
                        }>;
                        commitSha: z.ZodNullable<z.ZodString>;
                        url: z.ZodNullable<z.ZodString>;
                        pullRequests: z.ZodArray<z.ZodObject<{
                            repository: z.ZodString;
                            number: z.ZodNumber;
                            title: z.ZodString;
                            url: z.ZodString;
                        }, z.core.$strip>>;
                        hourBefore: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                        hourAfter: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                }, z.core.$strip>>>;
                deploys: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    version: z.ZodString;
                    previousVersion: z.ZodNullable<z.ZodString>;
                    deployedAt: z.ZodString;
                    firstSeenAt: z.ZodNullable<z.ZodString>;
                    rolloutEndAt: z.ZodNullable<z.ZodString>;
                    rollback: z.ZodBoolean;
                    source: z.ZodEnum<{
                        both: "both";
                        logs: "logs";
                        recorded: "recorded";
                    }>;
                    commitSha: z.ZodNullable<z.ZodString>;
                    url: z.ZodNullable<z.ZodString>;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        repository: z.ZodString;
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                    }, z.core.$strip>>;
                    hourBefore: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                    hourAfter: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unreliableServices: z.ZodArray<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">>;
            shipped: z.ZodOptional<z.ZodObject<{
                count: z.ZodNumber;
                repositories: z.ZodArray<z.ZodObject<{
                    fullName: z.ZodString;
                    provider: z.ZodEnum<{
                        bitbucket: "bitbucket";
                        gitcafe: "gitcafe";
                        github: "github";
                    }>;
                    branch: z.ZodString;
                    count: z.ZodNumber;
                    truncated: z.ZodBoolean;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                        authorLogin: z.ZodNullable<z.ZodString>;
                        mergedAt: z.ZodString;
                        mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unavailable: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
            sazabi: z.ZodObject<{
                issuesResolved: z.ZodNumber;
                pullRequestsOpened: z.ZodNumber;
                pullRequestsMerged: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>;
        reasons: z.ZodArray<z.ZodString>;
        text: z.ZodString;
        mdx: z.ZodNullable<z.ZodString>;
        mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type RenderRecapOutput = z.infer<typeof RenderRecapOutputSchema>;
export declare const DailyRecapSettingsSchema: z.ZodObject<{
    projectId: z.ZodString;
    enabled: z.ZodBoolean;
    timeZone: z.ZodString;
    hour: z.ZodNumber;
    skipQuietDays: z.ZodBoolean;
}, z.core.$strip>;
export type DailyRecapSettings = z.infer<typeof DailyRecapSettingsSchema>;
export declare const GetDailyRecapSettingsInputSchema: z.ZodObject<{
    projectId: z.ZodString;
}, z.core.$strip>;
export type GetDailyRecapSettingsInput = z.infer<typeof GetDailyRecapSettingsInputSchema>;
export declare const UpdateDailyRecapSettingsInputSchema: z.ZodObject<{
    projectId: z.ZodString;
    enabled: z.ZodOptional<z.ZodBoolean>;
    timeZone: z.ZodOptional<z.ZodString>;
    hour: z.ZodOptional<z.ZodNumber>;
    skipQuietDays: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type UpdateDailyRecapSettingsInput = z.infer<typeof UpdateDailyRecapSettingsInputSchema>;
export declare const listRecaps: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>, z.ZodObject<{
    recaps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
        date: z.ZodString;
        timeZone: z.ZodString;
        windowStart: z.ZodString;
        windowEnd: z.ZodString;
        verdict: z.ZodEnum<{
            bad: "bad";
            good: "good";
            watch: "watch";
        }>;
        quiet: z.ZodBoolean;
        headline: z.ZodString;
        sentAt: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
    nextCursor: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const getRecap: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    date: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    recap: z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
        date: z.ZodString;
        timeZone: z.ZodString;
        windowStart: z.ZodString;
        windowEnd: z.ZodString;
        verdict: z.ZodEnum<{
            bad: "bad";
            good: "good";
            watch: "watch";
        }>;
        quiet: z.ZodBoolean;
        headline: z.ZodString;
        sentAt: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        facts: z.ZodObject<{
            version: z.ZodLiteral<1>;
            issues: z.ZodObject<{
                opened: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                resolved: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                openAtEnd: z.ZodNumber;
            }, z.core.$strip>;
            components: z.ZodObject<{
                incidents: z.ZodArray<z.ZodObject<{
                    componentId: z.ZodString;
                    componentName: z.ZodString;
                    severity: z.ZodEnum<{
                        degraded: "degraded";
                        outage: "outage";
                    }>;
                    minutes: z.ZodNumber;
                }, z.core.$strip>>;
                new: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            statusReports: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                kind: z.ZodEnum<{
                    incident: "incident";
                    maintenance: "maintenance";
                }>;
                state: z.ZodString;
                startedAt: z.ZodString;
                resolvedAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            incidents: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                issueId: z.ZodString;
                provider: z.ZodString;
                status: z.ZodString;
                url: z.ZodNullable<z.ZodString>;
                openedAt: z.ZodString;
            }, z.core.$strip>>;
            traffic: z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                baselineWeeks: z.ZodNumber;
                requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
                services: z.ZodArray<z.ZodObject<{
                    serviceName: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                    baseline: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                logs: z.ZodObject<{
                    total: z.ZodNumber;
                    errors: z.ZodNumber;
                    baseline: z.ZodNullable<z.ZodObject<{
                        total: z.ZodNumber;
                        errors: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                events: z.ZodArray<z.ZodObject<{
                    eventName: z.ZodString;
                    count: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineCount: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    hour: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineRequests: z.ZodNullable<z.ZodNumber>;
                    baselineErrors: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">;
            newErrors: z.ZodNullable<z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    signalId: z.ZodString;
                    serviceName: z.ZodNullable<z.ZodString>;
                    message: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            automations: z.ZodObject<{
                runs: z.ZodNumber;
                failedCount: z.ZodNumber;
                failed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    automationId: z.ZodString;
                    automationName: z.ZodString;
                    status: z.ZodEnum<{
                        failed: "failed";
                        timed_out: "timed_out";
                    }>;
                    startedAt: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            deploys: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                timeZone: z.ZodString;
                count: z.ZodNumber;
                services: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    count: z.ZodNumber;
                    rollbacks: z.ZodNumber;
                    firstDeployedAt: z.ZodString;
                    flagged: z.ZodBoolean;
                    latest: z.ZodObject<{
                        service: z.ZodString;
                        environment: z.ZodNullable<z.ZodString>;
                        version: z.ZodString;
                        previousVersion: z.ZodNullable<z.ZodString>;
                        deployedAt: z.ZodString;
                        firstSeenAt: z.ZodNullable<z.ZodString>;
                        rolloutEndAt: z.ZodNullable<z.ZodString>;
                        rollback: z.ZodBoolean;
                        source: z.ZodEnum<{
                            both: "both";
                            logs: "logs";
                            recorded: "recorded";
                        }>;
                        commitSha: z.ZodNullable<z.ZodString>;
                        url: z.ZodNullable<z.ZodString>;
                        pullRequests: z.ZodArray<z.ZodObject<{
                            repository: z.ZodString;
                            number: z.ZodNumber;
                            title: z.ZodString;
                            url: z.ZodString;
                        }, z.core.$strip>>;
                        hourBefore: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                        hourAfter: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                }, z.core.$strip>>>;
                deploys: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    version: z.ZodString;
                    previousVersion: z.ZodNullable<z.ZodString>;
                    deployedAt: z.ZodString;
                    firstSeenAt: z.ZodNullable<z.ZodString>;
                    rolloutEndAt: z.ZodNullable<z.ZodString>;
                    rollback: z.ZodBoolean;
                    source: z.ZodEnum<{
                        both: "both";
                        logs: "logs";
                        recorded: "recorded";
                    }>;
                    commitSha: z.ZodNullable<z.ZodString>;
                    url: z.ZodNullable<z.ZodString>;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        repository: z.ZodString;
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                    }, z.core.$strip>>;
                    hourBefore: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                    hourAfter: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unreliableServices: z.ZodArray<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">>;
            shipped: z.ZodOptional<z.ZodObject<{
                count: z.ZodNumber;
                repositories: z.ZodArray<z.ZodObject<{
                    fullName: z.ZodString;
                    provider: z.ZodEnum<{
                        bitbucket: "bitbucket";
                        gitcafe: "gitcafe";
                        github: "github";
                    }>;
                    branch: z.ZodString;
                    count: z.ZodNumber;
                    truncated: z.ZodBoolean;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                        authorLogin: z.ZodNullable<z.ZodString>;
                        mergedAt: z.ZodString;
                        mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unavailable: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
            sazabi: z.ZodObject<{
                issuesResolved: z.ZodNumber;
                pullRequestsOpened: z.ZodNumber;
                pullRequestsMerged: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>;
        reasons: z.ZodArray<z.ZodString>;
        text: z.ZodString;
        mdx: z.ZodNullable<z.ZodString>;
        mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
    }, z.core.$strip>;
    liveCharts: z.ZodRecord<z.ZodString, z.ZodObject<{
        artifact: z.ZodObject<{
            version: z.ZodLiteral<2>;
            type: z.ZodLiteral<"timeseries">;
            query: z.ZodObject<{
                version: z.ZodLiteral<2>;
                predicate: z.ZodType<import("../log-query/index.js").PredicateTree<{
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
                }>, unknown, z.core.$ZodTypeInternals<import("../log-query/index.js").PredicateTree<{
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
                    numerator: z.ZodType<import("../log-query/index.js").PredicateTree<{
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
                    }>, unknown, z.core.$ZodTypeInternals<import("../log-query/index.js").PredicateTree<{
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
            view: z.ZodObject<{
                title: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        timeRange: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"absolute">;
            from: z.ZodISODateTime;
            to: z.ZodISODateTime;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"relative">;
            lookbackSeconds: z.ZodNumber;
        }, z.core.$strict>], "kind">;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const renderRecap: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    recap: z.ZodObject<{
        projectId: z.ZodString;
        date: z.ZodString;
        timeZone: z.ZodString;
        windowStart: z.ZodString;
        windowEnd: z.ZodString;
        verdict: z.ZodEnum<{
            bad: "bad";
            good: "good";
            watch: "watch";
        }>;
        quiet: z.ZodBoolean;
        headline: z.ZodString;
        facts: z.ZodObject<{
            version: z.ZodLiteral<1>;
            issues: z.ZodObject<{
                opened: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                resolved: z.ZodObject<{
                    count: z.ZodNumber;
                    listed: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        severity: z.ZodEnum<{
                            critical: "critical";
                            high: "high";
                            low: "low";
                            medium: "medium";
                        }>;
                        categories: z.ZodArray<z.ZodString>;
                        componentId: z.ZodNullable<z.ZodString>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                openAtEnd: z.ZodNumber;
            }, z.core.$strip>;
            components: z.ZodObject<{
                incidents: z.ZodArray<z.ZodObject<{
                    componentId: z.ZodString;
                    componentName: z.ZodString;
                    severity: z.ZodEnum<{
                        degraded: "degraded";
                        outage: "outage";
                    }>;
                    minutes: z.ZodNumber;
                }, z.core.$strip>>;
                new: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            statusReports: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                kind: z.ZodEnum<{
                    incident: "incident";
                    maintenance: "maintenance";
                }>;
                state: z.ZodString;
                startedAt: z.ZodString;
                resolvedAt: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            incidents: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                issueId: z.ZodString;
                provider: z.ZodString;
                status: z.ZodString;
                url: z.ZodNullable<z.ZodString>;
                openedAt: z.ZodString;
            }, z.core.$strip>>;
            traffic: z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                baselineWeeks: z.ZodNumber;
                requestBaselineWeeks: z.ZodOptional<z.ZodNumber>;
                services: z.ZodArray<z.ZodObject<{
                    serviceName: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    errorRate: z.ZodNullable<z.ZodNumber>;
                    p95Ms: z.ZodNullable<z.ZodNumber>;
                    baseline: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                logs: z.ZodObject<{
                    total: z.ZodNumber;
                    errors: z.ZodNumber;
                    baseline: z.ZodNullable<z.ZodObject<{
                        total: z.ZodNumber;
                        errors: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                events: z.ZodArray<z.ZodObject<{
                    eventName: z.ZodString;
                    count: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineCount: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                hours: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    hour: z.ZodString;
                    requests: z.ZodNumber;
                    errors: z.ZodNumber;
                    baselineRequests: z.ZodNullable<z.ZodNumber>;
                    baselineErrors: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">;
            newErrors: z.ZodNullable<z.ZodObject<{
                count: z.ZodNumber;
                listed: z.ZodArray<z.ZodObject<{
                    signalId: z.ZodString;
                    serviceName: z.ZodNullable<z.ZodString>;
                    message: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            automations: z.ZodObject<{
                runs: z.ZodNumber;
                failedCount: z.ZodNumber;
                failed: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    automationId: z.ZodString;
                    automationName: z.ZodString;
                    status: z.ZodEnum<{
                        failed: "failed";
                        timed_out: "timed_out";
                    }>;
                    startedAt: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            deploys: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                available: z.ZodLiteral<true>;
                timeZone: z.ZodString;
                count: z.ZodNumber;
                services: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    count: z.ZodNumber;
                    rollbacks: z.ZodNumber;
                    firstDeployedAt: z.ZodString;
                    flagged: z.ZodBoolean;
                    latest: z.ZodObject<{
                        service: z.ZodString;
                        environment: z.ZodNullable<z.ZodString>;
                        version: z.ZodString;
                        previousVersion: z.ZodNullable<z.ZodString>;
                        deployedAt: z.ZodString;
                        firstSeenAt: z.ZodNullable<z.ZodString>;
                        rolloutEndAt: z.ZodNullable<z.ZodString>;
                        rollback: z.ZodBoolean;
                        source: z.ZodEnum<{
                            both: "both";
                            logs: "logs";
                            recorded: "recorded";
                        }>;
                        commitSha: z.ZodNullable<z.ZodString>;
                        url: z.ZodNullable<z.ZodString>;
                        pullRequests: z.ZodArray<z.ZodObject<{
                            repository: z.ZodString;
                            number: z.ZodNumber;
                            title: z.ZodString;
                            url: z.ZodString;
                        }, z.core.$strip>>;
                        hourBefore: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                        hourAfter: z.ZodNullable<z.ZodObject<{
                            requests: z.ZodNumber;
                            errorRate: z.ZodNullable<z.ZodNumber>;
                            p95Ms: z.ZodNullable<z.ZodNumber>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                }, z.core.$strip>>>;
                deploys: z.ZodArray<z.ZodObject<{
                    service: z.ZodString;
                    environment: z.ZodNullable<z.ZodString>;
                    version: z.ZodString;
                    previousVersion: z.ZodNullable<z.ZodString>;
                    deployedAt: z.ZodString;
                    firstSeenAt: z.ZodNullable<z.ZodString>;
                    rolloutEndAt: z.ZodNullable<z.ZodString>;
                    rollback: z.ZodBoolean;
                    source: z.ZodEnum<{
                        both: "both";
                        logs: "logs";
                        recorded: "recorded";
                    }>;
                    commitSha: z.ZodNullable<z.ZodString>;
                    url: z.ZodNullable<z.ZodString>;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        repository: z.ZodString;
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                    }, z.core.$strip>>;
                    hourBefore: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                    hourAfter: z.ZodNullable<z.ZodObject<{
                        requests: z.ZodNumber;
                        errorRate: z.ZodNullable<z.ZodNumber>;
                        p95Ms: z.ZodNullable<z.ZodNumber>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unreliableServices: z.ZodArray<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                available: z.ZodLiteral<false>;
                reason: z.ZodString;
            }, z.core.$strip>], "available">>;
            shipped: z.ZodOptional<z.ZodObject<{
                count: z.ZodNumber;
                repositories: z.ZodArray<z.ZodObject<{
                    fullName: z.ZodString;
                    provider: z.ZodEnum<{
                        bitbucket: "bitbucket";
                        gitcafe: "gitcafe";
                        github: "github";
                    }>;
                    branch: z.ZodString;
                    count: z.ZodNumber;
                    truncated: z.ZodBoolean;
                    pullRequests: z.ZodArray<z.ZodObject<{
                        number: z.ZodNumber;
                        title: z.ZodString;
                        url: z.ZodString;
                        authorLogin: z.ZodNullable<z.ZodString>;
                        mergedAt: z.ZodString;
                        mergeCommitSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        headSha: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                unavailable: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
            sazabi: z.ZodObject<{
                issuesResolved: z.ZodNumber;
                pullRequestsOpened: z.ZodNumber;
                pullRequestsMerged: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>;
        reasons: z.ZodArray<z.ZodString>;
        text: z.ZodString;
        mdx: z.ZodNullable<z.ZodString>;
        mdxEngine: z.ZodNullable<z.ZodLiteral<"mdx-runtime">>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export declare const getProjectDailyRecapSettings: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    projectId: z.ZodString;
    enabled: z.ZodBoolean;
    timeZone: z.ZodString;
    hour: z.ZodNumber;
    skipQuietDays: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const updateProjectDailyRecapSettings: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    enabled: z.ZodOptional<z.ZodBoolean>;
    timeZone: z.ZodOptional<z.ZodString>;
    hour: z.ZodOptional<z.ZodNumber>;
    skipQuietDays: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    projectId: z.ZodString;
    enabled: z.ZodBoolean;
    timeZone: z.ZodString;
    hour: z.ZodNumber;
    skipQuietDays: z.ZodBoolean;
}, z.core.$strip>, "api">;
