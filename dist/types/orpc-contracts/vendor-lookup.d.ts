/**
 * The vendor ids a background job may resolve to their tenant before it knows
 * the organization (Ed's ruling 2026-10-11, §36 D3), each with the
 * output keys a lookup of that kind may answer. Tenant identifiers only:
 * which organization (and project, where one applies), and the id of the
 * record that matched, so the caller can continue under a tenant-scoped
 * principal. Never a record's contents, and never a secret or credential: a
 * webhook verification answers which webhook and tenant it is, and its signing
 * secret is read afterwards, organization-scoped, through the encrypted-config
 * path. An owner refuses to bind a lookup whose output names any other key.
 */
export declare const VENDOR_LOOKUP_OUTPUT_KEYS: {
    /** A Slack workspace (team id) to its organization and connection. */
    readonly slack_team: readonly ["organizationId", "connectionId"];
    /** A Microsoft Teams tenant to its organization and connection. */
    readonly microsoft_teams_tenant: readonly ["organizationId", "connectionId"];
    /**
     * A Discord user's direct-message route to the organization and Discord
     * bot connection their DMs run in.
     */
    readonly discord_direct_message_route: readonly ["organizationId", "connectionId"];
    /**
     * A Discord guild to the organization and Discord bot connection installed
     * in it.
     */
    readonly discord_guild: readonly ["organizationId", "connectionId"];
    /** A GitHub App installation to its organization and connection. */
    readonly github_installation: readonly ["organizationId", "connectionId"];
    /** A webhook delivery to the webhook it is for, and its tenant. */
    readonly webhook_verification: readonly ["organizationId", "projectId", "webhookId"];
    /** A vendor identity to the Sazabi user it belongs to, and organization. */
    readonly external_identity: readonly ["organizationId", "userId"];
    /** A tracker task to the Sazabi issue it was filed for, and its tenant. */
    readonly task_item: readonly ["organizationId", "projectId", "issueId"];
    /** A forge push to the code index lane it signals: its tenant and repository. */
    readonly code_index_push_target: readonly ["organizationId", "projectId", "repositoryId", "externalRepoId"];
    /**
     * A project id to its organization, for the public API's project scope
     * step, which has only the id a signed-in person names.
     */
    readonly project_tenant: readonly ["organizationId", "projectId"];
    /**
     * A run id to its organization and project, for the public API's internal
     * support-ticket route, which has only the run id the durable-agent names;
     * it then reads the run as that organization's system caller.
     */
    readonly run_tenant: readonly ["organizationId", "projectId"];
    /**
     * A GitCafe repository to every organization whose live GitCafe
     * integration links it to a live project. A `repos` row is
     * shared, so one delivery can belong to several organizations; the caller
     * reads each one's target afterwards, organization-scoped.
     */
    readonly gitcafe_repository_organizations: readonly ["organizationIds"];
};
export type VendorLookupKind = keyof typeof VENDOR_LOOKUP_OUTPUT_KEYS;
export declare const isVendorLookupKind: (value: string) => value is VendorLookupKind;
