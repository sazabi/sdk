export declare const FLEET_JOB_OUTPUT_KEYS: {
    /** Pending coding-agent recovery: one bounded page of dispatch/tenant ids. */
    readonly coding_agent_dispatch_recovery: readonly ["dispatches", "nextCursor"];
    /** The daily account snapshot's bounded billing movement history read. */
    readonly account_movements: readonly ["movements", "activatedPaid", "churned", "upsell", "contraction", "firstPaidActivationAt"];
    /** The account snapshot job's paged organization and project-count scan. */
    readonly account_snapshot_organizations: readonly ["organizations", "organizationId", "createdAt", "projects", "nextCursor"];
    /** The daily account snapshot's bounded billing-state lookup. */
    readonly account_snapshot_states: readonly ["states", "subscriptionStatus", "planSlug", "recurringAmountCents", "currency", "billingInterval", "cancelScheduledFor", "paused", "paymentFailedAt", "discountState", "trial", "trialReason", "isPaying", "paidSubscriptionEndedAt"];
    /** The daily account snapshot's accepted-log-byte windows per organization. */
    readonly account_log_intake: readonly ["intake", "dailyBytes", "bytesSinceTrackingStart"];
    /** The daily account snapshot's GitHub and Slack onboarding steps per organization. */
    readonly organization_onboarding_flags: readonly ["flags", "githubConnectedWithRepos", "slackConnectedWithDefaultChannel"];
    /**
     * The daily account snapshot's connection counts per organization:
     * live integration connections and their providers, connected
     * MCP connectors, and sandbox CLI connections of live projects. Read-only.
     */
    readonly organization_connection_counts: readonly ["counts", "integrations", "integrationProviders", "mcpConnectors", "sandboxClis"];
    /**
     * The daily account snapshot's usage per billable unit for one UTC day,
     * and the first accepted-log-byte time, per organization.
     * Read-only.
     */
    readonly account_daily_usage: readonly ["usage", "quantities", "firstAcceptedBytesAt"];
    /**
     * The component registry outbox drain's claim: in one
     * transaction, every expired component write gate cleared, every terminal
     * effect past retention pruned, then one bounded batch of pending effects
     * claimed under a fresh claim token. Answers the two counts and the claimed
     * rows, each with its tenant, operation and payload, which the drain then
     * dispatches.
     */
    readonly component_registry_outbox_claim: readonly ["expiredGateCount", "prunedCount", "rows", "id", "organizationId", "projectId", "operationId", "effectType", "dedupeKey", "payload", "createdAt", "claimedAt", "claimToken", "attemptCount"];
    /**
     * One claimed component registry outbox effect marked dispatched, by its id
     * and the claim token it was claimed under. Answers only whether
     * the claim still held.
     */
    readonly component_registry_outbox_completion: readonly ["completed"];
    /**
     * One claimed component registry outbox effect's failed attempt recorded,
     * by its id and claim token, terminal once it used its last attempt.
     * Answers only whether it went terminal and its attempt count,
     * or null when the claim no longer held.
     */
    readonly component_registry_outbox_failure: readonly ["failure", "terminal", "attemptCount"];
    /** Issue activity and outcome reads composed by the daily account job. */
    readonly issue_activity_by_organization: readonly ["activity", "hasIssue", "issuesThisWeek", "issuesLastWeek", "lastHumanIssueEventAt", "lastIssueAt", "firstBillableIssueAt", "issuesLast30Days", "issuesEngagedLast30Days", "lastEngagementAt"];
    readonly issue_creation_outcomes: readonly ["issues", "issueId", "organizationId", "projectId", "createdAt", "fixRequested", "fixed", "rejected", "interacted", "nextCursor"];
    /**
     * The issue recall audit's inactivity resolutions:
     * every resolution the inactivity sweep recorded in a window, across every
     * tenant, with its issue, tenant, time and the activity time the sweep went
     * by. Read-only.
     */
    readonly issue_inactive_resolutions: readonly ["resolutions", "issueId", "organizationId", "projectId", "resolvedAt", "lastActivityAt"];
    /**
     * The issue recall audit's duplicates born ignored:
     * every issue created ignored as a possible duplicate in a window, across
     * every tenant, with its tenant, the issue it duplicates and whether that
     * issue was closed at the time. Read-only.
     */
    readonly issue_born_ignored_duplicates: readonly ["duplicates", "issueId", "organizationId", "projectId", "createdAt", "duplicateOfIssueId", "canonicalClosedAtCreation"];
    /**
     * The stale automation run sweep: runs authorized but never started, and
     * runs whose workflow never recorded completion, before a cutoff, marked
     * timed_out. Answers the ids it marked.
     */
    readonly automation_run_timeouts: readonly ["authorizedNotStartedRunIds", "runningWorkflowRunIds"];
    /**
     * The due cron automation scan (Ed's Q2 ruling): one keyset page of the
     * enabled customer cron automations whose schedule fired in the look-back
     * window, for services/durable-agent's every-minute scheduler. Read-only.
     */
    readonly due_cron_automations: readonly ["dueAutomations", "nextCursor"];
    /**
     * services/durable-agent's lookup of the run a terminal activity closes
     * when its replay-fixed input carries only the run's id and key (the
     * coordinator's ruling of 2026-11-07 under Dan Young's §34-B ruling): the
     * live run, a deleted project's included, with its tenant, key,
     * billability and status, so the closing write can name its project.
     * Read-only.
     */
    readonly automation_run_completion: readonly ["run"];
    /**
     * services/durable-agent's load of an automation by id for a run whose
     * replay-fixed workflow input names no tenant (Dan Young's §34-B ruling,
     * 2026-11-07): the live automation row, whatever its project's state.
     * Read-only.
     */
    readonly automation_by_id: readonly ["automation"];
    /**
     * The pending issue-rejection adjustment sweep (Ed's ruling i):
     * every billing cycle with a pending rejection adjustment, reconciled one
     * cycle at a time. Answers only its counts.
     */
    readonly issue_rejection_adjustments: readonly ["cycles", "applied", "pending", "failed"];
    /**
     * The token usage materializer's source read: every billable,
     * completed, live run that did not error, by completion time inside a
     * window or by id, joined to its live steps' model and token counts, for
     * services/temporal-consumer's materializer activity to turn into usage
     * facts. Read-only.
     */
    readonly billable_run_token_rows: readonly ["rows", "organizationId", "projectId", "runId", "usageOccurredAt", "stepId", "modelId", "inputTokens", "cachedInputTokens", "cacheWriteInputTokens", "outputTokens", "textTokens", "reasoningTokens"];
    /**
     * The GitCafe mention's run slot read: one live run by its id,
     * which services/temporal-consumer's mention activity derives from the
     * vendor's repository and event ids rather than the tenant, with only its
     * thread, status, workflow run id and creation time. Read-only.
     */
    readonly run_by_id: readonly ["run"];
    /**
     * services/durable-agent's run read by id: one live run by the
     * id a workflow or request names, in any tenant, with the tenant, actor,
     * status and message fields its callers compare before they know, or to
     * check, whose run it is. Read-only.
     */
    readonly run_record: readonly ["run"];
    /**
     * services/durable-agent's run metrics read at finalization: a
     * run's version 1 metrics totalled from its completed steps, by the run id
     * alone. Read-only, and it answers no tenant.
     */
    readonly run_metrics: readonly ["metrics"];
    /**
     * The one-time version 2 dashboard port's per-dashboard write: one
     * dashboard's next revision, published from a converted document against
     * the base revision the run names, or skipped when that dashboard moved.
     * The port reaches customer projects whose `dashboards` flag is off, which
     * no tenant credential may write; the run's base revision makes a retried
     * item a no-op.
     */
    readonly dashboard_revision_port: readonly ["revision", "version", "skipped"];
    /**
     * The port's revert: one dashboard's stored version 1 revision republished
     * as its next revision, for a port write that has to come back out.
     */
    readonly dashboard_revision_revert: readonly ["revision", "version", "skipped"];
    /**
     * The port's own read of one dashboard's current revision — its number,
     * document version, stored-source hash and provenance — so a run's
     * verification checks what is stored rather than a dry run's answer.
     * Read-only.
     */
    readonly dashboard_revision_read: readonly ["found", "revision", "version", "sourceSha256", "provenance"];
    /**
     * The agent run failure-rate monitor's read: how many live runs
     * across every tenant completed or errored in a recent window, with the
     * errors by failure class. Read-only, and it answers no tenant.
     */
    readonly agent_run_outcomes: readonly ["completedCount", "errorCount", "errorsByFailureClass"];
    /**
     * The stale-run scan: one keyset page of the live runs
     * still `processing` past a cutoff, across every tenant, for the agent run
     * stalled monitor and the stale-run sweep. Read-only.
     */
    readonly stale_processing_runs: readonly ["runs", "runId", "threadId", "projectId", "organizationId", "workflowRunId", "assistantMessageId", "createdAt", "startedAt", "startRetriedByAdmission"];
    /**
     * The code index's repository inventory across every tenant:
     * every live project link with a live, clone-capable access source, or
     * those of the named repositories, one row per link and access source,
     * for services/temporal-consumer's reconciler, its empty-repository
     * checks and its clone credential resolution. Read-only.
     */
    readonly code_index_repository_candidates: readonly ["repositories", "repositoryId", "provider", "externalRepoId", "repoName", "fullName", "owner", "name", "defaultBranch", "organizationId", "projectId", "linkedAt", "access", "type", "installationId", "connectedAccountId", "connectedByUserId", "integrationConnectionId"];
    /**
     * The code index lag monitor's input: every code-indexable
     * project link created before a cutoff, one per project and repository.
     * Read-only.
     */
    readonly code_indexable_repository_links: readonly ["links", "repoName", "organizationId", "projectId", "linkedAt"];
    /**
     * The projects with a live link to one repository, in every organization,
     * for services/temporal-consumer's fan-out of a repository's
     * served publication or empty verdict to every project linking it.
     * Read-only.
     */
    readonly repository_linking_projects: readonly ["projects", "organizationId", "projectId"];
    /**
     * The repository backup scan: one keyset page of the live
     * GitHub repositories a live GitHub App access source reaches, per
     * organization, with their installations. Read-only.
     */
    readonly github_app_repository_access: readonly ["rows", "organizationId", "repositoryId", "githubRepoId", "installationIds", "owner", "name", "defaultBranch", "nextCursor"];
    /**
     * A purged tenant's repositories: every repository its projects
     * link or linked, tombstoned links included, and which of them another
     * organization still links live, for the deprovision run's code index
     * handler. Read-only.
     */
    readonly tenant_repositories: readonly ["repositoryIds", "sharedRepositoryIds"];
    /**
     * A revoked forge authorization's repository access retired:
     * every live access source the named connected accounts backed
     * soft-deleted, and the project links left without a usable source
     * unlinked, in one transaction. Answers the count and the unlinked links.
     */
    readonly connected_account_repository_access_retirement: readonly ["sourcesRetired", "unlinked", "organizationId", "projectId", "repoId"];
    /**
     * An uninstalled GitHub App installation retired: its
     * integration connections in every organization revoked, its installation
     * row retired, and its repository access sources and the project links
     * they alone backed retired, in one transaction. Answers the three counts
     * and the unlinked links.
     */
    readonly github_installation_retirement: readonly ["connectionsRevoked", "installationRowsRetired", "accessSourcesRetired", "unlinked", "organizationId", "projectId", "repoId"];
    /**
     * An approved GitHub App install request bound: the
     * vendor-event write an `installation.created` webhook naming a
     * `requester` makes, binding the installation to the one organization
     * where that member's own install attempt waits for approval. Answers only
     * what became of it.
     */
    readonly github_install_request_approval: readonly ["outcome"];
    /**
     * A forge pull request linked to the issues its body names with
     * `Sazabi-Issue: <issue-id>` lines: the vendor-event write a
     * pull request's `opened` or `edited` webhook makes, whose trailers may
     * name issues in several organizations. Each named issue is linked only
     * when its own project is connected to the pull request's repository, as
     * services/temporal-consumer's GitHub webhook handler linked it, with no
     * transaction. Answers each named issue's id and what became of it.
     */
    readonly issue_pull_request_trailer_links: readonly ["outcomes", "issueId", "outcome"];
    /**
     * The no-new-issues monitor's health read: when the newest
     * live issue was created, if after the caller's cutoff. Read-only.
     */
    readonly latest_issue_activity: readonly ["mostRecentAt"];
    /**
     * The no-new-threads monitor's health read: when the newest
     * regular, visible thread was created, if after the caller's cutoff.
     * Read-only.
     */
    readonly latest_thread_activity: readonly ["mostRecentAt"];
    /**
     * The daily account snapshot's thread activity per organization:
     * visible regular-thread counts for two seven-day windows, the active-week
     * streak and newest thread week, and the latest person-authored message
     * time, for a bounded page of organizations. Read-only.
     */
    readonly thread_activity_by_organization: readonly ["activity", "hasThread", "threadsThisWeek", "threadsLastWeek", "weeksActiveStreak", "lastThreadWeekStart", "lastUserMessageAt"];
    /**
     * The daily outcome job's thread starts: one keyset page of
     * visible regular threads first written to by a person in a window, each
     * with its tenant, source, starter and whether the starter returned.
     * Read-only.
     */
    readonly thread_start_outcomes: readonly ["threads", "threadId", "organizationId", "projectId", "source", "windowStart", "starterUserId", "starterReturned", "nextCursor"];
    /**
     * The durable-agent request health monitor's backlog read: how
     * many messages of one role and status exist across every tenant, and when
     * the oldest was created. Read-only, and it answers no tenant.
     */
    readonly message_created_at_aggregate: readonly ["count", "minCreatedAt"];
    /**
     * The durable-agent request health monitor's stuck-queue read:
     * how many queued user messages older than a cutoff sit on a thread with
     * no processing run, across every tenant, and when the oldest was created.
     * Read-only, and it answers no tenant.
     */
    readonly stuck_queued_user_messages: readonly ["count", "minCreatedAt"];
    /**
     * The weekly protocol-drift monitor's read: how many active, non-customer-
     * plane intake regions run each protocol version. Read-only, and it
     * answers no tenant.
     */
    readonly region_protocol_version_counts: readonly ["counts", "protocolVersion", "count"];
    /**
     * The Slack delivery claims monitor's read: the open outbound Slack
     * delivery claims older than a cutoff, counted by status with a bounded
     * sample of ids and keys. Never message text or vendor content. Read-only.
     */
    readonly aged_slack_delivery_claims: readonly ["counts", "pending", "failed", "uncertain", "samples", "id", "status", "deliveryKey", "threadId", "messageId", "runId", "createdAt", "requestStartedAt"];
    /**
     * The email/webhook delivery claims monitor's read: outbound email and
     * webhook sends still pending (no delivery verdict recorded) older than a
     * cutoff, counted by channel with a bounded sample of ids. Never message
     * or payload content. Read-only.
     */
    readonly aged_email_webhook_delivery_claims: readonly ["counts", "email", "webhook", "samples", "id", "channel", "threadId", "messageId", "runId", "createdAt"];
    /**
     * The message location services/temporal-consumer's Slack thinking-status
     * and Linear answer-stream refreshes read by the message id their workflow
     * names, before they know the tenant: only the message's
     * organization and thread. Read-only.
     */
    readonly message_location: readonly ["message"];
    /**
     * services/durable-agent's thread read by the id a request or workflow
     * names before it knows the tenant: the chat route's and run
     * stream's authorization (under the customer read rule), a Slack resume
     * and an older history replayed without its organization read the
     * thread's record and compare its tenant themselves. Read-only.
     */
    readonly thread_record_by_id: readonly ["thread"];
    /**
     * services/durable-agent's thread lineage read: a thread's
     * parent and purpose by its id alone, as a run's preparation and its
     * completion record read them. Read-only.
     */
    readonly thread_lineage: readonly ["thread"];
    /**
     * The Vercel sandbox egress sweep's and fleet reconcile's thread lookups:
     * the threads their sandboxes are named for, across every
     * tenant, each with its organization, project and sandbox pointer.
     * Read-only.
     */
    readonly sandbox_threads: readonly ["threads"];
    /**
     * durable-agent's reconcile sweep's queued-message scan: one
     * keyset page of threads with no active run holding queued user messages,
     * across every tenant, with each thread's tenant and oldest queued time.
     * Read-only.
     */
    readonly queued_idle_threads: readonly ["threads"];
    /**
     * durable-agent's reconcile sweep's expired-claim scan: one
     * keyset page of threads with no active run holding a user message claimed
     * in a window, across every tenant, with each thread's tenant. Read-only.
     */
    readonly stale_pending_claim_threads: readonly ["threads"];
    /**
     * The stale MCP authorizing expiry: every MCP connection stuck
     * in `authorizing` for over an hour soft-deleted, and every expired,
     * never-consumed MCP OAuth request hard-deleted, in one transaction.
     * Answers only its two counts.
     */
    readonly mcp_authorizing_expiry: readonly ["expiredConnections", "deletedOauthRequests"];
    /**
     * The read-isolation exclusion list (BYOC foundation "Every
     * reader and loop has an explicit rule"): every project whose ClickHouse
     * target is not shared, for billing parity, the drift check and the
     * empty-log-source reaper to leave out. Read-only.
     */
    readonly projects_on_non_shared_clickhouse_targets: readonly ["projects", "organizationId", "projectId"];
    /**
     * The project walk of services/temporal-consumer's component registry
     * stale sweep, open-issue digest and inactive-issue sweep: one
     * keyset page of live projects of live organizations, as their
     * organization and project ids, and on the first page the ids of live
     * projects left out for a blank organization, which the inactive-issue
     * sweep logs. Read-only.
     */
    readonly active_projects_page: readonly ["projects", "organizationId", "projectId", "excludedProjectIds"];
    /**
     * The issue recall audit's project census: every live project
     * of a live organization with its organization id and region, from the
     * read replica, and nothing else. Read-only.
     */
    readonly live_project_regions: readonly ["projects", "organizationId", "projectId", "region"];
    /**
     * One plane's cloud by its plane code (owned planes, "Every plane row names
     * its cloud"), for the admin API's staged-run executor read to compare with
     * a run's signed cloud, plus the plane's own ClickHouse target and how many
     * live projects it holds, which a plane teardown's start reads (Ed's ruling
     * (a), RULING #151). Read-only, and it answers nothing else.
     */
    readonly plane_cloud: readonly ["cloud", "clickhouseTarget", "liveProjectCount"];
    /**
     * Every managed log source, deleted or not, of every project a plane has
     * ever held, for a plane teardown's `purge-dlqs` to refuse on (RULING
     * #369). Names each source by its organization, project, id and provider
     * only. Read-only.
     */
    readonly plane_managed_log_sources: readonly ["sources", "organizationId", "projectId", "logSourceId", "provider"];
    /**
     * Every plane on one ClickHouse target that has a customer plane file, with
     * its owner organization (BYOC provisioning design, row 18), for a staged
     * run's `attachment_state_keys`. Read-only.
     */
    readonly clickhouse_target_planes: readonly ["planes"];
    /**
     * Every ClickHouse target's code, kind, status and AWS region (architect
     * ruling #166, RULING #264), for Exec's staged-run start to sign a
     * bring-up's preflight facts. Read-only.
     */
    readonly clickhouse_targets: readonly ["targets"];
    /**
     * One ClickHouse target's ClickHouse Cloud service ID by its code, or null
     * until its service stage writes one (architect RULING #242), for the
     * provisioner's candidate-test `narrow`. Read-only, and it answers nothing
     * else.
     */
    readonly clickhouse_target_service_id: readonly ["code", "cloudServiceId"];
    /**
     * One stage of a plane teardown's tenancy writes on the plane's own
     * ClickHouse target (byoc provisioning design, "Decision: One stage table
     * for bring-up and teardown"): drain, revoke its projects' keys, suspend,
     * or retire and unrelease the plane, after the executor verified the run.
     * Answers whether it succeeded or why it refused, and how many projects'
     * keys it revoked.
     */
    readonly plane_teardown_target: readonly ["result", "reason", "projectsRevoked"];
    /**
     * The daily security scan's scan
     * (docs/design/agent/ongoing-security-scans): one bounded page of
     * organizations eligible for automatic scans, each repository an eligible
     * project links with the facts of its latest scans (kinds, statuses,
     * commits, scanner generation, failure codes, times), and the cursor to the
     * next page. Read-only; the scans themselves are queued per organization.
     */
    readonly security_scan_due_targets: readonly ["targets", "organizationId", "projectId", "repositoryId", "active", "lastScan", "kind", "status", "commitSha", "failureCode", "finishedAt", "baseCommitSha", "lastFullScan", "scannerGeneration", "lastFailureCode", "nextCursor"];
    /**
     * The daily security scan drip's scan
     * (docs/design/agent/ongoing-security-scans): one bounded page of
     * organizations with filing on and unfiled confirmed findings, each with
     * the files (project, repository, path) of the finding groups the drip
     * would consider first, and the cursor to the next page. Read-only; the
     * filing runs per organization through
     * `securityScans.system.dripConfirmedFindings`.
     */
    readonly security_scan_drip_candidates: readonly ["organizations", "organizationId", "files", "projectId", "repositoryId", "path", "nextCursor"];
};
export type FleetJobKind = keyof typeof FLEET_JOB_OUTPUT_KEYS;
export declare const isFleetJobKind: (value: string) => value is FleetJobKind;
