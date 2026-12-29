import type { ContractRouterClient, InferContractRouterInputs, InferContractRouterOutputs } from "@orpc/contract";
import type { BrowserHandoff } from "../orpc-contracts/index.js";
import type { AgentDispatch, AgentDispatchProjectDefaultOutput, CancelAgentDispatchInput, GetAgentDispatchInput, CreateAgentDispatchInput, ListAgentDispatchesInput, ListAgentDispatchesOutput, ReplyAgentDispatchInput, SetAgentDispatchProjectDefaultInput, CreateWebhookInput, CreateWebhookOutput, DeleteArtifactInput, DeleteArtifactOutput, DeleteWebhookInput, DeleteWebhookOutput, DownloadArtifactDatasetsInput, DownloadArtifactDatasetsOutput, DownloadArtifactInput, DownloadArtifactOutput, EnableWebhookInput, EnableWebhookOutput, GetArtifactDatasetsInput, GetArtifactDatasetsOutput, GetArtifactInput, GetArtifactOutput, GetWebhookInput, GetWebhookOutput, ListArtifactsInput, ListArtifactsOutput, ListIssueArtifactsInput, ListIssueArtifactsOutput, ListWebhookDeliveriesInput, ListWebhookDeliveriesOutput, ListWebhooksInput, ListWebhooksOutput, RotateWebhookSecretInput, RotateWebhookSecretOutput, SubscribeWebhookInput, SubscribeWebhookOutput, TestWebhookInput, TestWebhookOutput, UnsubscribeWebhookInput, UnsubscribeWebhookOutput, UpdateWebhookInput, UpdateWebhookOutput, AddReposInput, AddReposOutput, GetRepoCapacityInput, GetRepoCapacityOutput, ListRepoBranchesInput, ListRepoBranchesOutput, UpdateRepoBaseBranchInput, UpdateRepoBaseBranchOutput, AddTeamMemberInput, AddTeamMemberOutput, CreateAttachmentInput, CreateAttachmentOutput, RegisterAttachmentInput, RegisterAttachmentOutput, AssignComponentTeamInput, AssignComponentTeamOutput, AutoTopUpSettings, BeginConnectedAccountConnectInput, BeginConnectedAccountConnectOutput, BeginIntegrationConnectInput, BeginIntegrationConnectOutput, BeginMcpOAuthInstallInput, BeginMcpOAuthInstallOutput, CancelRunInput, CancelRunOutput, ChangePlanInput, ChangePlanOutput, CheckoutSessionStatus, CommentOnTaskInput, CommentOnTaskOutput, CommentOnWorkItemInput, CommentOnWorkItemOutput, CommitComponentMergeInput, CommitComponentMergeOutput, CommitComponentReactivationInput, CommitComponentReactivationOutput, CreateCheckoutSessionInput, CreateCheckoutSessionOutput, CreateDeliveryRuleInput, CreateDeliveryRuleOutput, CreateTaskCreationRuleInput, CreateTaskCreationRuleOutput, DeleteTaskCreationRuleInput, DeleteTaskCreationRuleOutput, GetTaskCreationRuleInput, GetTaskCreationRuleOutput, ListTaskCreationRulesInput, ListTaskCreationRulesOutput, ReorderTaskCreationRulesInput, ReorderTaskCreationRulesOutput, GetTaskStatusMappingInput, GetTaskStatusMappingOutput, TaskStatusMappingOptionsInput, TaskStatusMappingOptionsOutput, UpdateTaskStatusMappingInput, UpdateTaskStatusMappingOutput, UpdateTaskCreationRuleInput, UpdateTaskCreationRuleOutput, CreateIntegrationConnectionInput, CreateIntegrationConnectionOutput, CreateIssueInput, CreateIssueOutput, CreateLogSourceInput, CreateLogSourceOutput, CreateLogStreamInput, CreateLogStreamOutput, CreateMcpConnectorInput, CreateMcpConnectorOutput, CreateSlackChannelInput, CreateSlackChannelOutput, CreatePortalSessionInput, CreatePortalSessionOutput, CreateProjectInput, CreateProjectMemoryInput, CreateProjectMemoryOutput, CreateProjectOutput, CreatePublicKeyOutput, CreateSecretKeyInput, CreateSecretKeyOutput, CreateTeamInput, CreateTeamOutput, CreateThreadShareLinkInput, CreateThreadShareLinkOutput, CreateUserOrganizationInput, CreateUserOrganizationOutput, CreateTaskInput, CreateTaskOutput, CreateWorkItemInput, CreateWorkItemOutput, DeactivatePublicKeyInput, DeactivatePublicKeyOutput, DeleteDeliveryRuleInput, DeleteDeliveryRuleOutput, DeleteKeyOutput, DeleteLogSourceInput, DeleteLogSourceOutput, DeleteLogStreamInput, DeleteLogStreamOutput, DeleteProjectMemoryInput, DeleteProjectMemoryOutput, DeleteSandboxEnvironmentVariableInput, DeleteSandboxEnvironmentVariableOutput, DeleteSandboxCliInput, DeleteSandboxCliOutput, DeleteSecretKeyInput, DeleteTeamInput, DeleteTeamOutput, DeliveryRuleOptionsOutput, DeregisterComponentInput, DeregisterComponentOutput, DisconnectConnectedAccountInput, DisconnectConnectedAccountOutput, DisconnectIntegrationConnectionInput, DisconnectIntegrationConnectionOutput, DisconnectMcpConnectorInput, EnsureLogForwardingPublicKeyInput, FinishOnboardingInput, FinishOnboardingOutput, FinishOnboardingSlackConnectInput, FinishOnboardingSlackConnectOutput, ForkThreadInput, ForkThreadOutput, GetRatedUsageInput, GetRatedUsageOutput, GetAccruedUsageChargesInput, GetAccruedUsageChargesOutput, GetAutoTopUpInput, GetBillingSummaryInput, GetBillingSummaryOutput, GetBillingUsageInput, GetBillingUsageOutput, GetCheckoutSessionStatusInput, GetComponentInput, GetComponentOutput, GetConnectedAccountConnectAttemptInput, GetConnectedAccountConnectAttemptOutput, GetIntegrationConnectAttemptInput, GetIntegrationConnectAttemptOutput, GetIntegrationConnectionInput, GetIntegrationConnectionOutput, GetIssueInput, GetIssueOutput, GetIssueAgentPromptInput, GetIssueAgentPromptOutput, ListIssueHistoryInput, ListIssueHistoryOutput, RequestIssueFixInput, RequestIssueFixOutput, MarkIssueReadInput, MarkIssueUnreadInput, IssueReadStateOutput, GetIssueRejectionContextInput, GetIssueRejectionContextOutput, GetKeyInput, GetLogSourceInput, GetLogSourceOutput, GetLogSourceDetailsInput, GetLogSourceDetailsOutput, GetLogStreamInput, GetLogStreamOutput, GetMcpConnectorDetailsInput, GetMcpConnectorDetailsOutput, GetMcpConnectorInput, GetMcpConnectorOutput, GetMcpOAuthInstallAttemptInput, GetMcpOAuthInstallAttemptOutput, GetOnboardingStateInput, GetOnboardingStateOutput, GetOrganizationInput, GetOrganizationOutput, GetPaymentMethodInput, GetProjectDetailsOutput, GetProjectInput, GetProjectMemoryInput, GetProjectMemoryOutput, GetProjectNotificationChannelsInput, GetProjectNotificationChannelsOutput, GetSandboxEnvironmentVariableInput, GetSandboxEnvironmentVariableOutput, GetPublicKeyOutput, GetRunInput, GetRunOutput, GetSecretKeyInput, GetSecretKeyOutput, GetStatusTimelineInput, GetStatusTimelineOutput, GetThreadInput, GetThreadOutput, GetThreadStatusInput, GetThreadStatusOutput, IgnoreIssueInput, IgnoreIssueOutput, InviteMemberInput, InviteMemberOutput, ListBillingTransactionsInput, ListBillingTransactionsOutput, ListComponentsInput, ListComponentsOutput, ListConnectedAccountsInput, ListConnectedAccountsOutput, UpdateConnectedAccountInput, UpdateConnectedAccountOutput, ListDeliveryRulesInput, ListDeliveryRulesOutput, ListIntegrationConnectionsInput, ListIntegrationConnectionsOutput, ListIntegrationProvidersInput, ListIntegrationProvidersOutput, ListInvitationsInput, ListInvitationsOutput, LinkIssuePullRequestInput, LinkIssuePullRequestOutput, LinkIssueTaskInput, LinkIssueTaskOutput, CreateIssueTaskInput, CreateIssueTaskOutput, UnlinkIssuePullRequestInput, UnlinkIssuePullRequestOutput, ListIssuesInput, ListIssuesOutput, ListKeysInput, ProjectKeyStatsInput, ProjectKeyStatsOutput, ListLogSourceProvidersOutput, ListLogSourcesInput, ListLogSourcesOutput, GetLogStreamOptionsInput, GetLogStreamOptionsOutput, ListLogStreamsInput, ListLogStreamsOutput, ListMcpConnectorsInput, ListMcpConnectorsOutput, ListMcpProvidersOutput, ListMembersInput, ListMembersOutput, ListMessagesInput, ListMessagesOutput, ListOrganizationsOutput, ListPlansInput, ListPlansOutput, ListProjectMemoryInput, ListProjectMemoryOutput, ListProjectsInput, ListProjectsOutput, ListPublicKeysOutput, ListPullRequestsInput, ListPullRequestsOutput, DismissRecommendationInput, DismissRecommendationOutput, GetRecommendationInput, GetRecommendationOutput, ListRecommendationsInput, ListRecommendationsOutput, ListSensorsInput, ListSensorsOutput, GetSensorInput, GetSensorOutput, ListSignalsInput, ListSignalsOutput, GetSignalInput, GetSignalOutput, ResolveFeatureFlagsInput, ResolveFeatureFlagsOutput, ListReposInput, ListReposOutput, ListRunsInput, ListRunsOutput, ListSandboxEnvironmentVariablesInput, ListSandboxEnvironmentVariablesOutput, ListSandboxCliConnectionsInput, ListSandboxCliConnectionsOutput, ListSandboxCliTypesOutput, ListSecretKeysInput, ListSecretKeysOutput, ListStatusIncidentsInput, ListStatusIncidentsOutput, ListTasksInput, ListTasksOutput, GetTeamInput, GetTeamOutput, ListTeamMembersInput, ListTeamMembersOutput, ListTeamsInput, ListTeamsOutput, ListThreadRunsInput, ListThreadRunsOutput, ListThreadShareLinksInput, ListThreadShareLinksOutput, ListThreadsInput, ListThreadsOutput, ListUsageGrantsInput, ListUsageGrantsOutput, ListUsageInvoicesInput, ListUsageInvoicesOutput, AskLogsInput, CreateDashboardInput, DashboardWriteOutput, DeleteDashboardInput, DeleteDashboardOutput, ListDashboardRecordsInput, ListDashboardRecordsOutput, GetDashboardInput, GetDashboardOutput, ListDashboardsInput, ListDashboardsOutput, RenderDashboardInput, RenderDashboardOutput, UpdateDashboardInput, ValidateDashboardInput, ValidateDashboardOutput, AskLogsOutput, ExecuteLogQueryInput, ExecuteLogQueryOutput, GetLogQueryInput, GetLogQueryOutput, ListLogQueriesInput, ListLogQueriesOutput, MeOutput, MuteIssueInput, MuteIssueOutput, PaymentMethodSummary, PreviewComponentMergeInput, PreviewComponentMergeOutput, PreviewComponentReactivationInput, PreviewComponentReactivationOutput, PutComponentRepositoriesInput, PutComponentRepositoriesOutput, PreviewPlanChangeInput, PreviewPlanChangeOutput, PublicApiContract, PurchaseCreditsInput, PurchaseCreditsOutput, PutProjectMemoryInput, PutProjectMemoryOutput, ReassignLogStreamInput, ReassignLogStreamOutput, RemoveLogStreamSignatureSecretInput, RemoveLogStreamSignatureSecretOutput, RetryLogStreamInput, RetryLogStreamOutput, RotateLogStreamSignatureSecretInput, RotateLogStreamSignatureSecretOutput, RegisterComponentInput, RegisterComponentOutput, RemoveMemberInput, RemoveMemberOutput, RemoveRepoInput, RemoveRepoOutput, RemoveTeamMemberInput, RemoveTeamMemberOutput, RenameComponentInput, RenameComponentOutput, UpdateComponentInput, UpdateComponentOutput, ReopenIssueInput, ReopenIssueOutput, RejectIssueInput, RejectIssueOutput, ResolveIssueInput, ResolveIssueOutput, ResumeSubscriptionCancellationOutput, RevokeInvitationInput, RevokeInvitationOutput, RevokeThreadShareLinkInput, RevokeThreadShareLinkOutput, ScheduleSubscriptionCancellationOutput, SearchIssuesInput, SearchIssuesOutput, SearchMessagesInput, SearchMessagesOutput, SearchProjectMemoryInput, SearchProjectMemoryOutput, SearchThreadsInput, SearchThreadsOutput, SetMcpConnectorReadOnlyInput, SetMcpConnectorReadOnlyOutput, SetThreadVisibilityInput, SetThreadVisibilityOutput, EnsureOnboardingDefaultProjectInput, EnsureOnboardingDefaultProjectOutput, CompleteOnboardingSampleIssueInput, CompleteOnboardingSampleIssueOutput, SkipOnboardingSampleIssueInput, SkipOnboardingSampleIssueOutput, SkipTaskInput, SkipTaskOutput, StopThreadInput, StopThreadOutput, UnskipTaskInput, UnskipTaskOutput, SubscriptionCancellationInput, SubscriptionCancellationPreview, CreateSupportTicketInput, CreateSupportTicketOutput, GetSupportTicketAvailabilityOutput, GetSupportTicketInput, GetSupportTicketOutput, ListSupportTicketsInput, ListSupportTicketsOutput, ReplyToSupportTicketInput, ReplyToSupportTicketOutput, TestSandboxCliInput, TestSandboxCliOutput, TransitionTaskInput, TransitionTaskOutput, TransitionWorkItemInput, TransitionWorkItemOutput, UnmuteIssueInput, UnmuteIssueOutput, UpdateIssueInput, UpdateIssueOutput, UpdateAutoTopUpInput, UpdateDeliveryRuleInput, UpdateDeliveryRuleOutput, UpdateIntegrationConnectionCredentialsInput, UpdateIntegrationConnectionCredentialsOutput, UpdateKeyInput, UpdatePublicKeyOutput, UpdateLogSourceInput, UpdateLogSourceOutput, UpdateLogStreamInput, UpdateLogStreamOutput, UpdateMcpConnectorInput, UpdateMcpConnectorOutput, UpdateMemberRoleInput, UpdateMemberRoleOutput, UpdateOrganizationInput, UpdateOrganizationOutput, UpdateProjectMemoryInput, UpdateProjectMemoryOutput, UpdateSecretKeyInput, UpdateTeamInput, UpdateTeamOutput, UpdateThreadInput, UpdateThreadOutput, UpsertSandboxCliInput, UpsertSandboxCliOutput, UpsertSandboxEnvironmentVariablesInput, UpsertSandboxEnvironmentVariablesOutput, CreateLogStreamsInput, CreateLogStreamsOutput, DeleteProjectInput, DeleteProjectOutput, DeleteSandboxInitScriptInput, DeleteSandboxInitScriptOutput, DeleteMicrosoftTeamsChannelProjectMappingInput, DeleteMicrosoftTeamsChannelProjectMappingOutput, DeleteSlackChannelProjectMappingInput, DeleteSlackChannelProjectMappingOutput, GetActiveCLIAttemptInput, GetActiveCLIAttemptOutput, GetLinearAutomationConfigurationInput, GetLinearAutomationConfigurationOutput, GetLogStreamVolumeStatsInput, GetLogStreamVolumeStatsOutput, GetSandboxInitScriptInput, GetSandboxInitScriptOutput, GetDiscordConfigurationInput, GetDiscordConfigurationOutput, GetMicrosoftTeamsConfigurationInput, GetMicrosoftTeamsConfigurationOutput, ListDiscordChannelProjectMappingsInput, ListDiscordChannelProjectMappingsOutput, ListDiscordChannelsInput, ListDiscordChannelsOutput, UpsertDiscordChannelProjectMappingInput, UpsertDiscordChannelProjectMappingOutput, DeleteDiscordChannelProjectMappingInput, DeleteDiscordChannelProjectMappingOutput, GetSlackConfigurationInput, GetSlackConfigurationOutput, ListMicrosoftTeamsChannelProjectMappingsInput, ListMicrosoftTeamsChannelProjectMappingsOutput, ListSlackChannelProjectMappingsInput, ListSlackChannelProjectMappingsOutput, ReassignAndReopenIssueInput, ReassignAndReopenIssueOutput, SetMicrosoftTeamsChannelProjectMappingInput, SetMicrosoftTeamsChannelProjectMappingOutput, SetSlackChannelProjectMappingInput, SetSlackChannelProjectMappingOutput, SkipOnboardingGithubAppInstallationInput, SkipOnboardingGithubAppInstallationOutput, SkipOnboardingIntegrationInput, SkipOnboardingIntegrationOutput, UpdateLinearAutomationConfigurationInput, UpdateLinearAutomationConfigurationOutput, UpdateDiscordConfigurationInput, UpdateDiscordConfigurationOutput, UpdateMicrosoftTeamsConfigurationInput, UpdateMicrosoftTeamsConfigurationOutput, UpdateProjectInput, ProjectIssueDetectionSettings, UpdateProjectIssueDetectionSettingsInput, UpdateProjectOutput, UpdateSlackConfigurationInput, UpdateSlackConfigurationOutput, UpsertSandboxInitScriptInput, UpsertSandboxInitScriptOutput } from "../public-api-contracts/index.js";
import { type AgentEventStream, type AgentRunStreamParams, type AgentThreadStreamParams } from "./agent-stream-transports.js";
import type { ClientFetch } from "./fetch.js";
export type { ClientFetch } from "./fetch.js";
import { type ForwardLogsOutput, type ForwardLogsParams } from "./log-transports.js";
export { type BrowserHandoff, pendingHandoff } from "../orpc-contracts/index.js";
export { operations, type PublicSdkOperation } from "./operations.js";
/** Reads the browser handoff descriptor for a published operation ID. */
export declare const browserHandoffFor: (operationId: string) => BrowserHandoff | undefined;
/**
 * Input and output of every contract operation, for the few whose contract
 * module exports no named `<Operation>Input` / `<Operation>Output` type
 * (`logSources.verify`, `sandboxClis.verify`, the external-identity JIT
 * policies, Microsoft Teams admin consent).
 */
type ContractInputs = InferContractRouterInputs<PublicApiContract>;
type ContractOutputs = InferContractRouterOutputs<PublicApiContract>;
type CreateCodexAccessTokenConnectionInput = ContractInputs["integrations"]["codexDeviceLogin"]["create"];
type CreateChannelCatalogRefreshInput = ContractInputs["integrations"]["channelCatalogs"]["refreshes"]["create"];
type CodexDeviceLoginInputs = ContractInputs["integrations"]["codexDeviceLogin"];
type CodexDeviceLoginOutputs = ContractOutputs["integrations"]["codexDeviceLogin"];
type ClaudeSignInInputs = ContractInputs["integrations"]["claude"];
type ClaudeSignInOutputs = ContractOutputs["integrations"]["claude"];
/** An input whose required organization the client fills from its context. */
type OrganizationFromContext<Input extends {
    organizationId: string;
}> = Omit<Input, "organizationId"> & Partial<Pick<Input, "organizationId">>;
export type { AgentStreamControlFrame, AgentStreamCursor, PublicAgentStreamEvent, PublicAgentStreamEventType, } from "../public-api-contracts/index.js";
export { AgentStreamControlFrameSchema, PublicAgentStreamEventSchema, PublicAgentStreamEventTypeSchema, ProgressStreamEventSchema, } from "../public-api-contracts/index.js";
export type { AgentEventStream, AgentRunStreamParams, AgentStreamCredentialProvider, AgentThreadStreamParams, } from "./agent-stream-transports.js";
export type { ForwardLogsInput, ForwardLogsOutput, ForwardLogsParams, } from "./log-transports.js";
export { ForwardLogsInputSchema, ForwardLogsOutputSchema, forwardLogsExamples, } from "./log-transports.js";
/**
 * Provides credentials and contextual selections for SDK calls.
 */
export interface CredentialProvider {
    getToken(): string | Promise<string>;
    getOrganizationId?(): string | undefined | Promise<string | undefined>;
    getProjectId?(): string | undefined | Promise<string | undefined>;
}
/**
 * Runtime configuration for the public API SDK.
 */
export interface CreateClientOptions {
    refuseBrowserHandoffs?: boolean;
    apiBaseUrl?: string;
    credentialProvider: CredentialProvider;
    fetch?: ClientFetch;
    intakeBaseUrl?: string;
    /**
     * Identifies the client surface making the request (e.g. "cli", "mcp"). Sent
     * as the `x-sazabi-client-source` header so the public API can record the
     * true provenance of agent runs and their initiating messages instead of
     * flattening every SDK caller to "api". Omit for raw SDK/API callers.
     */
    clientSource?: string;
    /**
     * Version of the client surface making the request (e.g. the installed CLI
     * version). Sent as the `x-sazabi-client-version` header so the API can log
     * version skew per request. Omit when the caller has no
     * meaningful version.
     */
    clientVersion?: string;
    /** Opaque run-scoped actor descriptor injected into trusted sandboxes. */
    sandboxActorDescriptor?: string;
    /** Opaque live-command proof, accepted only with a project system credential. */
    queryExecutionReference?: string;
}
/**
 * Caller-facing input for deferred thread creation.
 */
export interface CreateThreadParams {
    message: string;
    attachmentIds?: string[];
    projectId?: string;
    /** Stable id for retrying a create with the same first message. */
    requestId?: string;
    wait?: boolean;
    timeoutSeconds?: number;
    /** Purpose the thread is started for; `support` opens a conversation with Sazabi support. */
    kind?: "support";
    /** Issue in the project to start a shared discussion about; the thread is recorded in the issue's activity. */
    sourceIssueId?: string;
}
/**
 * Caller-facing input for deferred message append.
 */
export interface AppendMessageParams {
    attachmentIds?: string[];
    delivery?: "steer" | "queue";
    threadId: string;
    message: string;
    wait?: boolean;
    timeoutSeconds?: number;
}
/**
 * Polling options for deferred runs.
 */
export interface WaitForCompletionOptions {
    intervalMs?: number;
    timeoutMs?: number;
}
/**
 * Input for beginning a device authorization flow.
 */
export interface StartDeviceAuthorizationOptions {
    apiBaseUrl?: string;
    clientId?: string;
    scope?: string;
    fetch?: typeof globalThis.fetch;
}
/**
 * Input for polling a device authorization flow.
 */
export interface PollDeviceAuthorizationOptions {
    apiBaseUrl?: string;
    clientId?: string;
    deviceCode: string;
    fetch?: typeof globalThis.fetch;
}
/**
 * Device authorization response returned when the flow starts.
 */
export interface DeviceAuthorizationStart {
    deviceCode: string;
    userCode: string;
    verificationUri: string;
    verificationUriComplete: string;
    expiresIn: number;
    interval: number;
}
/**
 * Pending poll state.
 */
export interface DeviceAuthorizationPending {
    status: "pending";
    interval?: number;
}
/**
 * Successful poll state.
 */
export interface DeviceAuthorizationAuthorized {
    status: "authorized";
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    scope: string;
}
/**
 * Denied poll state.
 */
export interface DeviceAuthorizationDenied {
    status: "denied";
    message: string;
}
/**
 * Expired poll state.
 */
export interface DeviceAuthorizationExpired {
    status: "expired";
    message: string;
}
/**
 * Poll result for device authorization.
 */
export type DeviceAuthorizationPollResult = DeviceAuthorizationPending | DeviceAuthorizationAuthorized | DeviceAuthorizationDenied | DeviceAuthorizationExpired;
/**
 * SDK surface for contract-backed operations plus custom log transports.
 */
type IntegrationOperations<Group extends "settings" | "services"> = {
    [Operation in keyof ContractInputs["integrations"][Group] & keyof ContractOutputs["integrations"][Group]]: (input: ContractInputs["integrations"][Group][Operation]) => Promise<ContractOutputs["integrations"][Group][Operation]>;
};
export interface PublicSdkClient {
    raw: ContractRouterClient<PublicApiContract>;
    /** Calls a published operation with the same input shape as its raw method. */
    call(operationId: string, input: unknown): Promise<unknown>;
    me(): Promise<MeOutput>;
    account: {
        security: {
            get: () => Promise<ContractOutputs["account"]["security"]["get"]>;
        };
        stepUp: {
            create: (input: ContractInputs["account"]["stepUp"]["create"]) => Promise<ContractOutputs["account"]["stepUp"]["create"]>;
            emailCode: {
                create: (input: ContractInputs["account"]["stepUp"]["emailCode"]["create"]) => Promise<ContractOutputs["account"]["stepUp"]["emailCode"]["create"]>;
            };
        };
        password: {
            update: (input: ContractInputs["account"]["password"]["update"]) => Promise<ContractOutputs["account"]["password"]["update"]>;
            create: (input: ContractInputs["account"]["password"]["create"]) => Promise<ContractOutputs["account"]["password"]["create"]>;
        };
        twoFactor: {
            enable: (input: ContractInputs["account"]["twoFactor"]["enable"]) => Promise<ContractOutputs["account"]["twoFactor"]["enable"]>;
            verify: (input: ContractInputs["account"]["twoFactor"]["verify"]) => Promise<ContractOutputs["account"]["twoFactor"]["verify"]>;
            disable: (input: ContractInputs["account"]["twoFactor"]["disable"]) => Promise<ContractOutputs["account"]["twoFactor"]["disable"]>;
            backupCodes: {
                get: (input: ContractInputs["account"]["twoFactor"]["backupCodes"]["get"]) => Promise<ContractOutputs["account"]["twoFactor"]["backupCodes"]["get"]>;
                create: (input: ContractInputs["account"]["twoFactor"]["backupCodes"]["create"]) => Promise<ContractOutputs["account"]["twoFactor"]["backupCodes"]["create"]>;
            };
        };
    };
    sso: {
        domains: {
            update: (input: ContractInputs["sso"]["domains"]["update"]) => Promise<ContractOutputs["sso"]["domains"]["update"]>;
        };
        breakGlass: {
            setOwners: (input: ContractInputs["sso"]["breakGlass"]["setOwners"]) => Promise<ContractOutputs["sso"]["breakGlass"]["setOwners"]>;
        };
    };
    artifacts: {
        list(input?: Partial<ListArtifactsInput>): Promise<ListArtifactsOutput>;
        listIssueArtifacts(input: ListIssueArtifactsInput): Promise<ListIssueArtifactsOutput>;
        get(input: GetArtifactInput): Promise<GetArtifactOutput>;
        download(input: DownloadArtifactInput): Promise<DownloadArtifactOutput>;
        delete(input: DeleteArtifactInput): Promise<DeleteArtifactOutput>;
        datasets: {
            get(input: Partial<GetArtifactDatasetsInput> & {
                ref: string;
            }): Promise<GetArtifactDatasetsOutput>;
            download(input: Partial<DownloadArtifactDatasetsInput> & {
                ref: string;
            }): Promise<DownloadArtifactDatasetsOutput>;
        };
    };
    /**
     * Project dashboards authored as MDX. `projectId` defaults to the
     * credential's project. create/update return the `editBase` to insert into
     * `DashboardMeta` before the next update.
     */
    dashboards: {
        list(input?: Partial<ListDashboardsInput>): Promise<ListDashboardsOutput>;
        get(input: Pick<GetDashboardInput, "id"> & Partial<Omit<GetDashboardInput, "id">>): Promise<GetDashboardOutput>;
        validate(input: ValidateDashboardInput): Promise<ValidateDashboardOutput>;
        create(input: CreateDashboardInput): Promise<DashboardWriteOutput>;
        update(input: UpdateDashboardInput): Promise<DashboardWriteOutput>;
        render(input: RenderDashboardInput): Promise<RenderDashboardOutput>;
        records: {
            /** The records behind one clicked value of one component. */
            list(input: ListDashboardRecordsInput): Promise<ListDashboardRecordsOutput>;
        };
        delete(input: DeleteDashboardInput): Promise<DeleteDashboardOutput>;
    };
    logs: {
        /** Answers a natural-language question about stored logs (POST /logs/ask). */
        ask(input: AskLogsInput): Promise<AskLogsOutput>;
        /** Runs an earlier query's SQL again by `queryId`, with no model (POST /logs/queries/{queryId}/execute). */
        executeQuery(input: ExecuteLogQueryInput): Promise<ExecuteLogQueryOutput>;
        queries: {
            /** One stored log query by `queryId`, with its spec (GET /logs/queries/{queryId}). */
            get(input: Pick<GetLogQueryInput, "queryId"> & Partial<Omit<GetLogQueryInput, "queryId">>): Promise<GetLogQueryOutput>;
            /** The project's stored log queries, newest first (GET /logs/queries). */
            list(input?: Partial<ListLogQueriesInput>): Promise<ListLogQueriesOutput>;
        };
        forward(input: ForwardLogsParams): Promise<ForwardLogsOutput>;
    };
    onboarding: {
        getState(input?: Partial<GetOnboardingStateInput>): Promise<GetOnboardingStateOutput>;
        skipSampleIssue(input?: SkipOnboardingSampleIssueInput): Promise<SkipOnboardingSampleIssueOutput>;
        skipIntegration(input: SkipOnboardingIntegrationInput): Promise<SkipOnboardingIntegrationOutput>;
        skipGithubAppInstallation(input?: SkipOnboardingGithubAppInstallationInput): Promise<SkipOnboardingGithubAppInstallationOutput>;
        /**
         * Creates the organization's default project unless it already has an
         * active one, atomically per organization; `created` says
         * which happened.
         */
        ensureDefaultProject(input?: Partial<EnsureOnboardingDefaultProjectInput>): Promise<EnsureOnboardingDefaultProjectOutput>;
        completeSampleIssue(input?: CompleteOnboardingSampleIssueInput): Promise<CompleteOnboardingSampleIssueOutput>;
        slackConnect: {
            /**
             * Records the "Connect with us on Slack" notice as read: the step's
             * only completion.
             */
            finish(input?: FinishOnboardingSlackConnectInput): Promise<FinishOnboardingSlackConnectOutput>;
        };
        finish(input: FinishOnboardingInput): Promise<FinishOnboardingOutput>;
    };
    organizations: {
        list(): Promise<ListOrganizationsOutput>;
        get(input: GetOrganizationInput): Promise<GetOrganizationOutput>;
        create(input: CreateUserOrganizationInput): Promise<CreateUserOrganizationOutput>;
        update(input: Omit<UpdateOrganizationInput, "organizationId"> & Partial<Pick<UpdateOrganizationInput, "organizationId">>): Promise<UpdateOrganizationOutput>;
        domainJoin: {
            list(): Promise<ContractOutputs["organizations"]["domainJoin"]["list"]>;
            create(input: ContractInputs["organizations"]["domainJoin"]["create"]): Promise<ContractOutputs["organizations"]["domainJoin"]["create"]>;
        };
        domainJoinRequests: {
            create(input: ContractInputs["organizations"]["domainJoinRequests"]["create"]): Promise<ContractOutputs["organizations"]["domainJoinRequests"]["create"]>;
        };
    };
    members: {
        list(input?: Partial<ListMembersInput>): Promise<ListMembersOutput>;
        updateRole(input: Omit<UpdateMemberRoleInput, "organizationId"> & Partial<Pick<UpdateMemberRoleInput, "organizationId">>): Promise<UpdateMemberRoleOutput>;
        remove(input: Omit<RemoveMemberInput, "organizationId"> & Partial<Pick<RemoveMemberInput, "organizationId">>): Promise<RemoveMemberOutput>;
        invite(input: Omit<InviteMemberInput, "organizationId"> & Partial<Pick<InviteMemberInput, "organizationId">>): Promise<InviteMemberOutput>;
        listInvitations(input?: Partial<ListInvitationsInput>): Promise<ListInvitationsOutput>;
        revokeInvitation(input: Omit<RevokeInvitationInput, "organizationId"> & Partial<Pick<RevokeInvitationInput, "organizationId">>): Promise<RevokeInvitationOutput>;
    };
    teams: {
        list(input?: Partial<ListTeamsInput>): Promise<ListTeamsOutput>;
        get(input: Omit<GetTeamInput, "organizationId"> & Partial<Pick<GetTeamInput, "organizationId">>): Promise<GetTeamOutput>;
        create(input: Omit<CreateTeamInput, "organizationId"> & Partial<Pick<CreateTeamInput, "organizationId">>): Promise<CreateTeamOutput>;
        update(input: Omit<UpdateTeamInput, "organizationId"> & Partial<Pick<UpdateTeamInput, "organizationId">>): Promise<UpdateTeamOutput>;
        delete(input: Omit<DeleteTeamInput, "organizationId"> & Partial<Pick<DeleteTeamInput, "organizationId">>): Promise<DeleteTeamOutput>;
        addMember(input: Omit<AddTeamMemberInput, "organizationId"> & Partial<Pick<AddTeamMemberInput, "organizationId">>): Promise<AddTeamMemberOutput>;
        removeMember(input: Omit<RemoveTeamMemberInput, "organizationId"> & Partial<Pick<RemoveTeamMemberInput, "organizationId">>): Promise<RemoveTeamMemberOutput>;
        listMembers(input: Omit<ListTeamMembersInput, "organizationId"> & Partial<Pick<ListTeamMembersInput, "organizationId">>): Promise<ListTeamMembersOutput>;
    };
    publicKeys: {
        list(input?: Partial<ListKeysInput>): Promise<ListPublicKeysOutput>;
        get(input: GetKeyInput): Promise<GetPublicKeyOutput>;
        volumeStats(input?: ProjectKeyStatsInput): Promise<ProjectKeyStatsOutput>;
        ensureLogForwarding(input?: EnsureLogForwardingPublicKeyInput): Promise<CreatePublicKeyOutput>;
        update(input: UpdateKeyInput): Promise<UpdatePublicKeyOutput>;
        deactivate(input: DeactivatePublicKeyInput): Promise<DeactivatePublicKeyOutput>;
    };
    secretKeys: {
        list(input?: Partial<ListSecretKeysInput>): Promise<ListSecretKeysOutput>;
        get(input: GetSecretKeyInput): Promise<GetSecretKeyOutput>;
        create(input: CreateSecretKeyInput): Promise<CreateSecretKeyOutput>;
        update(input: UpdateSecretKeyInput): Promise<GetSecretKeyOutput>;
        delete(input: DeleteSecretKeyInput): Promise<DeleteKeyOutput>;
    };
    search: {
        threads(input: Pick<SearchThreadsInput, "query"> & Partial<Omit<SearchThreadsInput, "query">>): Promise<SearchThreadsOutput>;
        messages(input: Pick<SearchMessagesInput, "query"> & Partial<Omit<SearchMessagesInput, "query">>): Promise<SearchMessagesOutput>;
    };
    projects: {
        getIssueDetectionSettings(input: GetProjectInput): Promise<ProjectIssueDetectionSettings>;
        updateIssueDetectionSettings(input: UpdateProjectIssueDetectionSettingsInput): Promise<ProjectIssueDetectionSettings>;
        codeReviewSettings: {
            /** A project's code review settings: code review, security review, Logging review and git commit author (GET /projects/{projectId}/code-review-settings). */
            get(input: ContractInputs["projects"]["codeReviewSettings"]["get"]): Promise<ContractOutputs["projects"]["codeReviewSettings"]["get"]>;
            /** Changes any of a project's code review settings; omitted fields stay unchanged (PATCH /projects/{projectId}/code-review-settings). */
            update(input: ContractInputs["projects"]["codeReviewSettings"]["update"]): Promise<ContractOutputs["projects"]["codeReviewSettings"]["update"]>;
        };
        /** Who can reach a project (GET|POST /projects/{projectId}/members, PATCH|DELETE .../members/{userId}). Writes need a user credential. */
        members: {
            list(input: ContractInputs["projects"]["members"]["list"]): Promise<ContractOutputs["projects"]["members"]["list"]>;
            add(input: ContractInputs["projects"]["members"]["add"]): Promise<ContractOutputs["projects"]["members"]["add"]>;
            updateRole(input: ContractInputs["projects"]["members"]["updateRole"]): Promise<ContractOutputs["projects"]["members"]["updateRole"]>;
            remove(input: ContractInputs["projects"]["members"]["remove"]): Promise<ContractOutputs["projects"]["members"]["remove"]>;
        };
        /** Opens a project to the organization or restricts it to its members (PUT /projects/{projectId}/access-mode). */
        accessMode: {
            update(input: ContractInputs["projects"]["accessMode"]["update"]): Promise<ContractOutputs["projects"]["accessMode"]["update"]>;
        };
        /** How long a project's logs are kept (GET /projects/{projectId}/log-retention). */
        logRetention: {
            get(input: ContractInputs["projects"]["logRetention"]["get"]): Promise<ContractOutputs["projects"]["logRetention"]["get"]>;
        };
        list(input?: Partial<ListProjectsInput>): Promise<ListProjectsOutput>;
        get(input: GetProjectInput): Promise<GetProjectDetailsOutput>;
        create(input: Pick<CreateProjectInput, "name"> & Partial<CreateProjectInput>): Promise<CreateProjectOutput>;
        update(input: UpdateProjectInput): Promise<UpdateProjectOutput>;
        delete(input: DeleteProjectInput): Promise<DeleteProjectOutput>;
    };
    messages: {
        get(input: ContractInputs["messages"]["get"]): Promise<ContractOutputs["messages"]["get"]>;
        cancel(input: ContractInputs["messages"]["cancel"]): Promise<ContractOutputs["messages"]["cancel"]>;
        list(input: Pick<ListMessagesInput, "threadId"> & Partial<Omit<ListMessagesInput, "threadId">>): Promise<ListMessagesOutput>;
        append(input: AppendMessageParams): Promise<DeferredHandle>;
    };
    attachments: {
        create(input: CreateAttachmentInput): Promise<CreateAttachmentOutput>;
        register(input: RegisterAttachmentInput): Promise<RegisterAttachmentOutput>;
    };
    threads: {
        list(input?: Partial<ListThreadsInput>): Promise<ListThreadsOutput>;
        get(input: GetThreadInput): Promise<GetThreadOutput>;
        getStatus(input: GetThreadStatusInput): Promise<GetThreadStatusOutput>;
        stop(input: StopThreadInput): Promise<StopThreadOutput>;
        create(input: CreateThreadParams): Promise<DeferredHandle>;
        update(input: UpdateThreadInput): Promise<UpdateThreadOutput>;
        fork(input: ForkThreadInput): Promise<ForkThreadOutput>;
        setVisibility(input: SetThreadVisibilityInput): Promise<SetThreadVisibilityOutput>;
        createShareLink(input: CreateThreadShareLinkInput): Promise<CreateThreadShareLinkOutput>;
        listShareLinks(input: ListThreadShareLinksInput): Promise<ListThreadShareLinksOutput>;
        shareLinks: {
            get(input: ContractInputs["threads"]["shareLinks"]["get"]): Promise<ContractOutputs["threads"]["shareLinks"]["get"]>;
        };
        revokeShareLink(input: RevokeThreadShareLinkInput): Promise<RevokeThreadShareLinkOutput>;
        /**
         * Opens a Server-Sent Events stream of the thread's live agent-run events.
         * Iterate the result; read `.cursor` to resume after a disconnect.
         */
        stream(input: AgentThreadStreamParams): Promise<AgentEventStream>;
    };
    runs: {
        list(input?: Partial<ListRunsInput>): Promise<ListRunsOutput>;
        listForThread(input: Pick<ListThreadRunsInput, "threadId"> & Partial<Omit<ListThreadRunsInput, "threadId">>): Promise<ListThreadRunsOutput>;
        get(input: GetRunInput): Promise<GetRunOutput>;
        cancel(input: CancelRunInput): Promise<CancelRunOutput>;
        /**
         * Opens a Server-Sent Events stream of the run's agent events. Iterate the
         * result; read `.cursor` to resume after a disconnect.
         */
        stream(input: AgentRunStreamParams): Promise<AgentEventStream>;
    };
    logSources: {
        instanceVolumeStats: {
            get(input: ContractInputs["logSources"]["instanceVolumeStats"]["get"]): Promise<ContractOutputs["logSources"]["instanceVolumeStats"]["get"]>;
        };
        listProviders(): Promise<ListLogSourceProvidersOutput>;
        list(input?: Partial<ListLogSourcesInput>): Promise<ListLogSourcesOutput>;
        get(input: GetLogSourceInput): Promise<GetLogSourceOutput>;
        /** Values only Sazabi can supply for a native log source's credential. */
        details(input: GetLogSourceDetailsInput): Promise<GetLogSourceDetailsOutput>;
        create(input: Omit<CreateLogSourceInput, "projectId"> & Partial<Pick<CreateLogSourceInput, "projectId">>): Promise<CreateLogSourceOutput>;
        update(input: UpdateLogSourceInput): Promise<UpdateLogSourceOutput>;
        delete(input: DeleteLogSourceInput): Promise<DeleteLogSourceOutput>;
        verify(input: ContractInputs["logSources"]["verify"]): Promise<ContractOutputs["logSources"]["verify"]>;
    };
    logStreams: {
        refresh: {
            update(input: ContractInputs["logStreams"]["refresh"]["update"]): Promise<ContractOutputs["logStreams"]["refresh"]["update"]>;
        };
        signatureOutcomes: {
            get(input: ContractInputs["logStreams"]["signatureOutcomes"]["get"]): Promise<ContractOutputs["logStreams"]["signatureOutcomes"]["get"]>;
        };
        ingestionTimeseries: {
            get(input: ContractInputs["logStreams"]["ingestionTimeseries"]["get"]): Promise<ContractOutputs["logStreams"]["ingestionTimeseries"]["get"]>;
        };
        /** Omit `logSourceId` to list every log stream in the project. */
        list(input?: ListLogStreamsInput): Promise<ListLogStreamsOutput>;
        /** The JSON Schema of one log stream config a native log source can create. */
        options(input: Pick<GetLogStreamOptionsInput, "logSourceId"> & Partial<Omit<GetLogStreamOptionsInput, "logSourceId">>): Promise<GetLogStreamOptionsOutput>;
        get(input: GetLogStreamInput): Promise<GetLogStreamOutput>;
        create(input: CreateLogStreamInput): Promise<CreateLogStreamOutput>;
        update(input: UpdateLogStreamInput): Promise<UpdateLogStreamOutput>;
        delete(input: DeleteLogStreamInput): Promise<DeleteLogStreamOutput>;
        /** Retry a failed native log stream's vendor setup. */
        retry(input: RetryLogStreamInput): Promise<RetryLogStreamOutput>;
        reassign(input: ReassignLogStreamInput): Promise<ReassignLogStreamOutput>;
        /** Rotate a verified stream's webhook verification secret. */
        rotateSecret(input: RotateLogStreamSignatureSecretInput): Promise<RotateLogStreamSignatureSecretOutput>;
        signatureSecrets: {
            /** Stop accepting one webhook verification secret. */
            remove(input: RemoveLogStreamSignatureSecretInput): Promise<RemoveLogStreamSignatureSecretOutput>;
        };
        createBatch(input: CreateLogStreamsInput): Promise<CreateLogStreamsOutput>;
        volumeStats(input: GetLogStreamVolumeStatsInput): Promise<GetLogStreamVolumeStatsOutput>;
    };
    connectedAccounts: {
        beginConnect(input: BeginConnectedAccountConnectInput): Promise<BeginConnectedAccountConnectOutput>;
        getConnectAttempt(input: GetConnectedAccountConnectAttemptInput): Promise<GetConnectedAccountConnectAttemptOutput>;
        list(input?: Partial<ListConnectedAccountsInput>): Promise<ListConnectedAccountsOutput>;
        update(input: UpdateConnectedAccountInput): Promise<UpdateConnectedAccountOutput>;
        disconnect(input: DisconnectConnectedAccountInput): Promise<DisconnectConnectedAccountOutput>;
    };
    integrations: {
        settings: IntegrationOperations<"settings">;
        services: IntegrationOperations<"services">;
        test(input: ContractInputs["integrations"]["test"]): Promise<ContractOutputs["integrations"]["test"]>;
        codexDeviceLogin: {
            create(input: Omit<CreateCodexAccessTokenConnectionInput, "organizationId"> & Partial<Pick<CreateCodexAccessTokenConnectionInput, "organizationId">>): Promise<ContractOutputs["integrations"]["codexDeviceLogin"]["create"]>;
            beginConnect(input: OrganizationFromContext<CodexDeviceLoginInputs["beginConnect"]>): Promise<CodexDeviceLoginOutputs["beginConnect"]>;
            getStatus(input: OrganizationFromContext<CodexDeviceLoginInputs["getStatus"]>): Promise<CodexDeviceLoginOutputs["getStatus"]>;
            finish(input: OrganizationFromContext<CodexDeviceLoginInputs["finish"]>): Promise<CodexDeviceLoginOutputs["finish"]>;
        };
        claude: {
            beginConnect(input: OrganizationFromContext<ClaudeSignInInputs["beginConnect"]>): Promise<ClaudeSignInOutputs["beginConnect"]>;
            finish(input: OrganizationFromContext<ClaudeSignInInputs["finish"]>): Promise<ClaudeSignInOutputs["finish"]>;
        };
        channelCatalogs: {
            refreshes: {
                create(input: Omit<CreateChannelCatalogRefreshInput, "organizationId"> & Partial<Pick<CreateChannelCatalogRefreshInput, "organizationId">>): Promise<ContractOutputs["integrations"]["channelCatalogs"]["refreshes"]["create"]>;
            };
        };
        listProviders(input?: Partial<ListIntegrationProvidersInput>): Promise<ListIntegrationProvidersOutput>;
        listConnections(input?: Partial<ListIntegrationConnectionsInput>): Promise<ListIntegrationConnectionsOutput>;
        getConnection(input: GetIntegrationConnectionInput): Promise<GetIntegrationConnectionOutput>;
        createConnection(input: CreateIntegrationConnectionInput): Promise<CreateIntegrationConnectionOutput>;
        beginConnect(input: BeginIntegrationConnectInput): Promise<BeginIntegrationConnectOutput>;
        getConnectAttempt(input: GetIntegrationConnectAttemptInput): Promise<GetIntegrationConnectAttemptOutput>;
        disconnectConnection(input: DisconnectIntegrationConnectionInput): Promise<DisconnectIntegrationConnectionOutput>;
        updateConnectionCredentials(input: UpdateIntegrationConnectionCredentialsInput): Promise<UpdateIntegrationConnectionCredentialsOutput>;
        createSlackChannel(input: CreateSlackChannelInput): Promise<CreateSlackChannelOutput>;
        getActiveCLIAttempt(input: GetActiveCLIAttemptInput): Promise<GetActiveCLIAttemptOutput>;
        getLinearAutomationConfiguration(input: GetLinearAutomationConfigurationInput): Promise<GetLinearAutomationConfigurationOutput>;
        updateLinearAutomationConfiguration(input: UpdateLinearAutomationConfigurationInput): Promise<UpdateLinearAutomationConfigurationOutput>;
        getOrganizationExternalIdentityJitPolicy(input?: ContractInputs["integrations"]["getOrganizationExternalIdentityJitPolicy"]): Promise<ContractOutputs["integrations"]["getOrganizationExternalIdentityJitPolicy"]>;
        updateOrganizationExternalIdentityJitPolicy(input: ContractInputs["integrations"]["updateOrganizationExternalIdentityJitPolicy"]): Promise<ContractOutputs["integrations"]["updateOrganizationExternalIdentityJitPolicy"]>;
        getConnectionExternalIdentityJitPolicy(input: ContractInputs["integrations"]["getConnectionExternalIdentityJitPolicy"]): Promise<ContractOutputs["integrations"]["getConnectionExternalIdentityJitPolicy"]>;
        updateConnectionExternalIdentityJitPolicy(input: ContractInputs["integrations"]["updateConnectionExternalIdentityJitPolicy"]): Promise<ContractOutputs["integrations"]["updateConnectionExternalIdentityJitPolicy"]>;
        getMicrosoftTeamsAdminConsent(input: ContractInputs["integrations"]["getMicrosoftTeamsAdminConsent"]): Promise<ContractOutputs["integrations"]["getMicrosoftTeamsAdminConsent"]>;
        getSlackConfiguration(input: GetSlackConfigurationInput): Promise<GetSlackConfigurationOutput>;
        updateSlackConfiguration(input: UpdateSlackConfigurationInput): Promise<UpdateSlackConfigurationOutput>;
        listSlackChannelProjectMappings(input: ListSlackChannelProjectMappingsInput): Promise<ListSlackChannelProjectMappingsOutput>;
        setSlackChannelProjectMapping(input: SetSlackChannelProjectMappingInput): Promise<SetSlackChannelProjectMappingOutput>;
        deleteSlackChannelProjectMapping(input: DeleteSlackChannelProjectMappingInput): Promise<DeleteSlackChannelProjectMappingOutput>;
        listMicrosoftTeamsChannelProjectMappings(input: ListMicrosoftTeamsChannelProjectMappingsInput): Promise<ListMicrosoftTeamsChannelProjectMappingsOutput>;
        setMicrosoftTeamsChannelProjectMapping(input: SetMicrosoftTeamsChannelProjectMappingInput): Promise<SetMicrosoftTeamsChannelProjectMappingOutput>;
        deleteMicrosoftTeamsChannelProjectMapping(input: DeleteMicrosoftTeamsChannelProjectMappingInput): Promise<DeleteMicrosoftTeamsChannelProjectMappingOutput>;
        microsoftTeamsConfiguration: {
            /** A Teams connection's default project and automatic-responses setting (GET /integrations/connections/{connectionId}/microsoft-teams-configuration). */
            get(input: GetMicrosoftTeamsConfigurationInput): Promise<GetMicrosoftTeamsConfigurationOutput>;
            /** Sets or clears a Teams connection's default project, or turns automatic responses on or off (PATCH /integrations/connections/{connectionId}/microsoft-teams-configuration). */
            update(input: UpdateMicrosoftTeamsConfigurationInput): Promise<UpdateMicrosoftTeamsConfigurationOutput>;
        };
        discordConfiguration: {
            /** A Discord bot connection's default project and automatic-responses setting (GET /integrations/connections/{connectionId}/discord-configuration). */
            get(input: GetDiscordConfigurationInput): Promise<GetDiscordConfigurationOutput>;
            /** Sets or clears a Discord bot connection's default project, or turns automatic responses on or off (PATCH /integrations/connections/{connectionId}/discord-configuration). */
            update(input: UpdateDiscordConfigurationInput): Promise<UpdateDiscordConfigurationOutput>;
        };
        discordChannels: {
            /** The text and announcement channels the bot sees in a Discord bot connection's server (GET /integrations/connections/{connectionId}/discord-channels). */
            list(input: ListDiscordChannelsInput): Promise<ListDiscordChannelsOutput>;
        };
        discordChannelProjectMappings: {
            /** A Discord bot connection's channel-to-project mappings (GET /integrations/connections/{connectionId}/discord-channel-project-mappings). */
            list(input: ListDiscordChannelProjectMappingsInput): Promise<ListDiscordChannelProjectMappingsOutput>;
            /** Creates or replaces a Discord channel's mapping (PUT /integrations/connections/{connectionId}/discord-channel-project-mappings/{discordChannelId}). */
            upsert(input: UpsertDiscordChannelProjectMappingInput): Promise<UpsertDiscordChannelProjectMappingOutput>;
            /** Removes a Discord channel's mapping (DELETE /integrations/connections/{connectionId}/discord-channel-project-mappings/{discordChannelId}). */
            delete(input: DeleteDiscordChannelProjectMappingInput): Promise<DeleteDiscordChannelProjectMappingOutput>;
        };
    };
    mcpConnectors: {
        list(input?: Partial<ListMcpConnectorsInput>): Promise<ListMcpConnectorsOutput>;
        get(input: Omit<GetMcpConnectorInput, "projectId"> & Partial<Pick<GetMcpConnectorInput, "projectId">>): Promise<GetMcpConnectorOutput>;
        details(input: Omit<GetMcpConnectorDetailsInput, "projectId"> & Partial<Pick<GetMcpConnectorDetailsInput, "projectId">>): Promise<GetMcpConnectorDetailsOutput>;
        listProviders(): Promise<ListMcpProvidersOutput>;
        create(input: Omit<CreateMcpConnectorInput, "projectId"> & Partial<Pick<CreateMcpConnectorInput, "projectId">>): Promise<CreateMcpConnectorOutput>;
        update(input: Omit<UpdateMcpConnectorInput, "projectId"> & Partial<Pick<UpdateMcpConnectorInput, "projectId">>): Promise<UpdateMcpConnectorOutput>;
        disconnect(input: Omit<DisconnectMcpConnectorInput, "projectId"> & Partial<Pick<DisconnectMcpConnectorInput, "projectId">>): Promise<void>;
        setReadOnly(input: Omit<SetMcpConnectorReadOnlyInput, "projectId"> & Partial<Pick<SetMcpConnectorReadOnlyInput, "projectId">>): Promise<SetMcpConnectorReadOnlyOutput>;
        beginOAuthInstall(input: Omit<BeginMcpOAuthInstallInput, "projectId"> & Partial<Pick<BeginMcpOAuthInstallInput, "projectId">>): Promise<BeginMcpOAuthInstallOutput>;
        getOAuthInstallAttempt(input: Omit<GetMcpOAuthInstallAttemptInput, "projectId"> & Partial<Pick<GetMcpOAuthInstallAttemptInput, "projectId">>): Promise<GetMcpOAuthInstallAttemptOutput>;
    };
    sandboxEnvironmentVariables: {
        delete(input: Omit<DeleteSandboxEnvironmentVariableInput, "projectId"> & Partial<Pick<DeleteSandboxEnvironmentVariableInput, "projectId">>): Promise<DeleteSandboxEnvironmentVariableOutput>;
        get(input: Omit<GetSandboxEnvironmentVariableInput, "projectId"> & Partial<Pick<GetSandboxEnvironmentVariableInput, "projectId">>): Promise<GetSandboxEnvironmentVariableOutput>;
        list(input?: Partial<ListSandboxEnvironmentVariablesInput>): Promise<ListSandboxEnvironmentVariablesOutput>;
        upsert(input: Omit<UpsertSandboxEnvironmentVariablesInput, "projectId"> & Partial<Pick<UpsertSandboxEnvironmentVariablesInput, "projectId">>): Promise<UpsertSandboxEnvironmentVariablesOutput>;
    };
    sandboxInitScript: {
        get(input?: Partial<GetSandboxInitScriptInput>): Promise<GetSandboxInitScriptOutput>;
        upsert(input: Omit<UpsertSandboxInitScriptInput, "projectId"> & Partial<Pick<UpsertSandboxInitScriptInput, "projectId">>): Promise<UpsertSandboxInitScriptOutput>;
        delete(input?: Partial<DeleteSandboxInitScriptInput>): Promise<DeleteSandboxInitScriptOutput>;
    };
    sandboxCliSetupContext: {
        get(input: ContractInputs["sandboxCliSetupContext"]["get"]): Promise<ContractOutputs["sandboxCliSetupContext"]["get"]>;
    };
    sandboxClis: {
        delete(input: Omit<DeleteSandboxCliInput, "projectId"> & Partial<Pick<DeleteSandboxCliInput, "projectId">>): Promise<DeleteSandboxCliOutput>;
        listConnections(input?: Partial<ListSandboxCliConnectionsInput>): Promise<ListSandboxCliConnectionsOutput>;
        listTypes(): Promise<ListSandboxCliTypesOutput>;
        test(input: Omit<TestSandboxCliInput, "projectId"> & Partial<Pick<TestSandboxCliInput, "projectId">>): Promise<TestSandboxCliOutput>;
        upsert(input: UpsertSandboxCliInput): Promise<UpsertSandboxCliOutput>;
        verify(input: ContractInputs["sandboxClis"]["verify"]): Promise<ContractOutputs["sandboxClis"]["verify"]>;
    };
    memory: {
        list(input?: Partial<Omit<ListProjectMemoryInput, "kind">> & {
            kind?: string;
        }): Promise<ListProjectMemoryOutput>;
        get(input: GetProjectMemoryInput): Promise<GetProjectMemoryOutput>;
        put(input: PutProjectMemoryInput): Promise<PutProjectMemoryOutput>;
        create(input: CreateProjectMemoryInput): Promise<CreateProjectMemoryOutput>;
        update(input: UpdateProjectMemoryInput): Promise<UpdateProjectMemoryOutput>;
        search(input: Omit<SearchProjectMemoryInput, "kind" | "limit"> & {
            kind?: string;
            limit?: number;
        }): Promise<SearchProjectMemoryOutput>;
        delete(input: DeleteProjectMemoryInput): Promise<DeleteProjectMemoryOutput>;
    };
    supportTickets: {
        create(input: Omit<CreateSupportTicketInput, "organizationId" | "projectId"> & Partial<Pick<CreateSupportTicketInput, "organizationId" | "projectId">>): Promise<CreateSupportTicketOutput>;
        availability(): Promise<GetSupportTicketAvailabilityOutput>;
        list(input?: Omit<ListSupportTicketsInput, "organizationId" | "limit"> & Partial<Pick<ListSupportTicketsInput, "organizationId" | "limit">>): Promise<ListSupportTicketsOutput>;
        get(input: Omit<GetSupportTicketInput, "organizationId"> & Partial<Pick<GetSupportTicketInput, "organizationId">>): Promise<GetSupportTicketOutput>;
        reply(input: ReplyToSupportTicketInput): Promise<ReplyToSupportTicketOutput>;
    };
    issues: {
        create(input: Omit<CreateIssueInput, "projectId"> & Partial<Pick<CreateIssueInput, "projectId">>): Promise<CreateIssueOutput>;
        list(input?: Partial<ListIssuesInput>): Promise<ListIssuesOutput>;
        search(input?: Partial<SearchIssuesInput>): Promise<SearchIssuesOutput>;
        get(input: GetIssueInput): Promise<GetIssueOutput>;
        /**
         * Gets the prompt that hands an issue to your own coding agent.
         */
        getAgentPrompt(input: GetIssueAgentPromptInput): Promise<GetIssueAgentPromptOutput>;
        history: {
            /** Lists an issue's activity oldest first; the first entry carries the report. */
            list(input: ListIssueHistoryInput): Promise<ListIssueHistoryOutput>;
        };
        fixes: {
            /** Asks Sazabi's agent to fix an open issue, as the issue page's Fix button does. */
            create(input: RequestIssueFixInput): Promise<RequestIssueFixOutput>;
        };
        /** Marks an issue read for the calling user, up to its latest activity (people only). */
        read(input: MarkIssueReadInput): Promise<IssueReadStateOutput>;
        /** Marks an issue unread for the calling user, whatever its activity (people only). */
        unread(input: MarkIssueUnreadInput): Promise<IssueReadStateOutput>;
        /** Links a pull request to an issue as a fix or suspected cause. */
        linkPullRequest(input: Omit<LinkIssuePullRequestInput, "relation"> & Partial<Pick<LinkIssuePullRequestInput, "relation">>): Promise<LinkIssuePullRequestOutput>;
        unlinkPullRequest(input: UnlinkIssuePullRequestInput): Promise<UnlinkIssuePullRequestOutput>;
        /** Links an existing task in the connected tracker to an issue. */
        linkTask(input: LinkIssueTaskInput): Promise<LinkIssueTaskOutput>;
        tasks: {
            /** Files a task for the issue in the Linear team the project files into and links it. */
            create(input: CreateIssueTaskInput): Promise<CreateIssueTaskOutput>;
        };
        getRejectionContext(input: GetIssueRejectionContextInput): Promise<GetIssueRejectionContextOutput>;
        reject(input: RejectIssueInput): Promise<RejectIssueOutput>;
        resolve(input: ResolveIssueInput): Promise<ResolveIssueOutput>;
        ignore(input: IgnoreIssueInput): Promise<IgnoreIssueOutput>;
        reopen(input: ReopenIssueInput): Promise<ReopenIssueOutput>;
        mute(input: MuteIssueInput): Promise<MuteIssueOutput>;
        unmute(input: UnmuteIssueInput): Promise<UnmuteIssueOutput>;
        /**
         * Changes an issue's severity, with a note recorded in its history. A
         * change notifies no one.
         */
        update(input: UpdateIssueInput): Promise<UpdateIssueOutput>;
        /**
         * Moves a resolved or ignored issue onto a different active component and
         * reopens it in one step.
         */
        reassignAndReopen(input: ReassignAndReopenIssueInput): Promise<ReassignAndReopenIssueOutput>;
    };
    /** The coding-agent attempts an issue fix (`issues.fixes.create`) or a thread handoff (`create`) hands off. */
    agentDispatches: {
        /**
         * Hands a task to a connected coding agent from any thread, with no
         * issue; the attempt reports back into that thread.
         */
        create(input: CreateAgentDispatchInput): Promise<AgentDispatch>;
        /** Lists the coding-agent attempts in a project, on an issue or in a thread. */
        list(input: Omit<ListAgentDispatchesInput, "limit"> & Partial<Pick<ListAgentDispatchesInput, "limit">>): Promise<ListAgentDispatchesOutput>;
        /** Gets an attempt with all its linked pull requests. */
        get(input: GetAgentDispatchInput): Promise<AgentDispatch>;
        replies: {
            /** Sends a follow-up to the coding agent as the authenticated person. */
            create(input: ReplyAgentDispatchInput): Promise<AgentDispatch>;
        };
        /**
         * Requests cancellation of an attempt; the acknowledgement is not
         * terminal completion.
         */
        cancel(input: CancelAgentDispatchInput): Promise<AgentDispatch>;
        projectDefault: {
            /** Gets the coding agent the project's Fix hands off to without asking. */
            get(input: ContractInputs["agentDispatches"]["projectDefault"]["get"]): Promise<AgentDispatchProjectDefaultOutput>;
            /**
             * Sets the coding agent the project's Fix hands off to without asking,
             * or clears it (`agent: null`) so Fix asks again.
             */
            update(input: Omit<SetAgentDispatchProjectDefaultInput, "clearEnvironment"> & Partial<Pick<SetAgentDispatchProjectDefaultInput, "clearEnvironment">>): Promise<AgentDispatchProjectDefaultOutput>;
        };
    };
    /**
     * @deprecated Work items renamed to tasks. Use
     * {@link PublicSdkClient.tasks} `create`/`comment`/`transition` instead;
     * removed in v2.0 (2027-03-01).
     */
    workItems: {
        /** @deprecated Use `tasks.create`; removed in v2.0 (2027-03-01). */
        create(input: Partial<CreateWorkItemInput> & Pick<CreateWorkItemInput, "container" | "title">): Promise<CreateWorkItemOutput>;
        /** @deprecated Use `tasks.comment`; removed in v2.0 (2027-03-01). */
        comment(input: CommentOnWorkItemInput): Promise<CommentOnWorkItemOutput>;
        /** @deprecated Use `tasks.transition`; removed in v2.0 (2027-03-01). */
        transition(input: TransitionWorkItemInput): Promise<TransitionWorkItemOutput>;
    };
    pullRequests: {
        list(input?: Partial<ListPullRequestsInput>): Promise<ListPullRequestsOutput>;
    };
    components: {
        list(input?: Partial<ListComponentsInput>): Promise<ListComponentsOutput>;
        get(input: GetComponentInput): Promise<GetComponentOutput>;
        register(input: Omit<RegisterComponentInput, "projectId"> & Partial<Pick<RegisterComponentInput, "projectId">>): Promise<RegisterComponentOutput>;
        deregister(input: DeregisterComponentInput): Promise<DeregisterComponentOutput>;
        rename(input: RenameComponentInput): Promise<RenameComponentOutput>;
        update(input: UpdateComponentInput): Promise<UpdateComponentOutput>;
        assignTeam(input: AssignComponentTeamInput): Promise<AssignComponentTeamOutput>;
        repositories: {
            put(input: Omit<PutComponentRepositoriesInput, "projectId"> & Partial<Pick<PutComponentRepositoriesInput, "projectId">>): Promise<PutComponentRepositoriesOutput>;
        };
        reactivationPreview(input: PreviewComponentReactivationInput): Promise<PreviewComponentReactivationOutput>;
        reactivate(input: CommitComponentReactivationInput): Promise<CommitComponentReactivationOutput>;
        mergePreview(input: Omit<PreviewComponentMergeInput, "projectId"> & Partial<Pick<PreviewComponentMergeInput, "projectId">>): Promise<PreviewComponentMergeOutput>;
        merge(input: Omit<CommitComponentMergeInput, "projectId"> & Partial<Pick<CommitComponentMergeInput, "projectId">>): Promise<CommitComponentMergeOutput>;
        incidents: {
            list(input?: Partial<ListStatusIncidentsInput>): Promise<ListStatusIncidentsOutput>;
        };
        timeline(input: GetStatusTimelineInput): Promise<GetStatusTimelineOutput>;
    };
    billing: {
        ratedUsage: {
            get(input: GetRatedUsageInput): Promise<GetRatedUsageOutput>;
        };
        getSummary(input?: Partial<GetBillingSummaryInput>): Promise<GetBillingSummaryOutput>;
        getUsage(input?: Partial<GetBillingUsageInput>): Promise<GetBillingUsageOutput>;
        getAccruedUsageCharges(input?: Partial<GetAccruedUsageChargesInput>): Promise<GetAccruedUsageChargesOutput>;
        listUsageInvoices(input?: Partial<ListUsageInvoicesInput>): Promise<ListUsageInvoicesOutput>;
        listUsageGrants(input?: Partial<ListUsageGrantsInput>): Promise<ListUsageGrantsOutput>;
        listTransactions(input?: Partial<ListBillingTransactionsInput>): Promise<ListBillingTransactionsOutput>;
        previewSubscriptionCancellation(input?: Partial<SubscriptionCancellationInput>): Promise<SubscriptionCancellationPreview>;
        scheduleSubscriptionCancellation(input?: Partial<SubscriptionCancellationInput>): Promise<ScheduleSubscriptionCancellationOutput>;
        resumeSubscriptionCancellation(input?: Partial<SubscriptionCancellationInput>): Promise<ResumeSubscriptionCancellationOutput>;
        getAutoTopUp(input?: Partial<GetAutoTopUpInput>): Promise<AutoTopUpSettings>;
        updateAutoTopUp(input: Omit<UpdateAutoTopUpInput, "organizationId"> & Partial<Pick<UpdateAutoTopUpInput, "organizationId">>): Promise<AutoTopUpSettings>;
        /** The organization's per-cycle USD usage budgets and per-scope eligibility (GET /billing/budgets). */
        listUsageBudgets(input?: ContractInputs["billing"]["listUsageBudgets"]): Promise<ContractOutputs["billing"]["listUsageBudgets"]>;
        /** Creates a per-cycle USD usage budget (POST /billing/budgets). */
        createUsageBudget(input: ContractInputs["billing"]["createUsageBudget"]): Promise<ContractOutputs["billing"]["createUsageBudget"]>;
        /** Changes a usage budget's limit or enabled state; omitted fields stay unchanged (PATCH /billing/budgets/{budgetId}). */
        updateUsageBudget(input: ContractInputs["billing"]["updateUsageBudget"]): Promise<ContractOutputs["billing"]["updateUsageBudget"]>;
        /** Deletes a usage budget (DELETE /billing/budgets/{budgetId}). */
        deleteUsageBudget(input: ContractInputs["billing"]["deleteUsageBudget"]): Promise<ContractOutputs["billing"]["deleteUsageBudget"]>;
        purchaseCredits(input: Omit<PurchaseCreditsInput, "organizationId"> & Partial<Pick<PurchaseCreditsInput, "organizationId">>): Promise<PurchaseCreditsOutput>;
        listPlans(input?: Partial<ListPlansInput>): Promise<ListPlansOutput>;
        previewPlanChange(input: Omit<PreviewPlanChangeInput, "organizationId"> & Partial<Pick<PreviewPlanChangeInput, "organizationId">>): Promise<PreviewPlanChangeOutput>;
        changePlan(input: Omit<ChangePlanInput, "organizationId"> & Partial<Pick<ChangePlanInput, "organizationId">>): Promise<ChangePlanOutput>;
        createCheckoutSession(input: Omit<CreateCheckoutSessionInput, "organizationId"> & Partial<Pick<CreateCheckoutSessionInput, "organizationId">>): Promise<CreateCheckoutSessionOutput>;
        getCheckoutSessionStatus(input: Omit<GetCheckoutSessionStatusInput, "organizationId"> & Partial<Pick<GetCheckoutSessionStatusInput, "organizationId">>): Promise<CheckoutSessionStatus>;
        createPortalSession(input?: Partial<CreatePortalSessionInput>): Promise<CreatePortalSessionOutput>;
        getPaymentMethod(input?: Partial<GetPaymentMethodInput>): Promise<PaymentMethodSummary>;
    };
    tasks: {
        /** Onboarding task-checklist listing (not tracker tasks). */
        list(input?: Partial<ListTasksInput>): Promise<ListTasksOutput>;
        /** Org-wide skip for an optional onboarding task (not tracker tasks). */
        skip(input: SkipTaskInput): Promise<SkipTaskOutput>;
        /** Reopen a skipped onboarding task (not tracker tasks). */
        unskip(input: UnskipTaskInput): Promise<UnskipTaskOutput>;
        create(input: Partial<CreateTaskInput> & Pick<CreateTaskInput, "container" | "title">): Promise<CreateTaskOutput>;
        comment(input: CommentOnTaskInput): Promise<CommentOnTaskOutput>;
        transition(input: TransitionTaskInput): Promise<TransitionTaskOutput>;
    };
    featureFlags: {
        resolve(input?: Partial<ResolveFeatureFlagsInput>): Promise<ResolveFeatureFlagsOutput>;
    };
    recommendations: {
        list(input?: Partial<ListRecommendationsInput>): Promise<ListRecommendationsOutput>;
        get(input: Pick<GetRecommendationInput, "id"> & Partial<GetRecommendationInput>): Promise<GetRecommendationOutput>;
        /** Dismiss an action or a connection for the signed-in person. */
        dismiss(input: DismissRecommendationInput): Promise<DismissRecommendationOutput>;
        /** Bring back a recommendation the signed-in person dismissed. */
        undismiss(input: DismissRecommendationInput): Promise<DismissRecommendationOutput>;
    };
    /** Connected accounts and integrations that need attention (GET /connections/attention, GET /connections/account-attention). */
    connections: {
        attention: {
            list(input?: Partial<ContractInputs["connections"]["attention"]["list"]>): Promise<ContractOutputs["connections"]["attention"]["list"]>;
        };
        accountAttention: {
            list(): Promise<ContractOutputs["connections"]["accountAttention"]["list"]>;
        };
    };
    /** The signed-in user's own name and profile picture (PATCH /me). */
    profile: {
        update(input: ContractInputs["profile"]["update"]): Promise<ContractOutputs["profile"]["update"]>;
    };
    /** Phone verification and SMS settings for the signed-in user. */
    phoneNumber: {
        get(): Promise<ContractOutputs["phoneNumber"]["get"]>;
        create(input: ContractInputs["phoneNumber"]["create"]): Promise<ContractOutputs["phoneNumber"]["create"]>;
        verify(input: ContractInputs["phoneNumber"]["verify"]): Promise<ContractOutputs["phoneNumber"]["verify"]>;
        remove(): Promise<ContractOutputs["phoneNumber"]["remove"]>;
    };
    /** The signed-in user's account-wide notification preferences (GET|PUT /me/notification-preferences); user credentials only. */
    notificationPreferences: {
        list(): Promise<ContractOutputs["notificationPreferences"]["list"]>;
        update(input: Partial<ContractInputs["notificationPreferences"]["update"]> & Pick<ContractInputs["notificationPreferences"]["update"], "channel" | "notificationType" | "enabled">): Promise<ContractOutputs["notificationPreferences"]["update"]>;
    };
    accountMetrics: {
        get(input: ContractInputs["accountMetrics"]["get"]): Promise<ContractOutputs["accountMetrics"]["get"]>;
    };
    sensors: {
        list(input?: Partial<ListSensorsInput>): Promise<ListSensorsOutput>;
        get(input: Pick<GetSensorInput, "sensorId"> & Partial<GetSensorInput>): Promise<GetSensorOutput>;
    };
    signals: {
        list(input?: Partial<ListSignalsInput>): Promise<ListSignalsOutput>;
        get(input: Pick<GetSignalInput, "signalId"> & Partial<GetSignalInput>): Promise<GetSignalOutput>;
    };
    repos: {
        getUsage(input?: Partial<GetRepoCapacityInput>): Promise<GetRepoCapacityOutput>;
        list(input?: Partial<ListReposInput>): Promise<ListReposOutput>;
        add(input: Omit<AddReposInput, "projectId"> & Partial<Pick<AddReposInput, "projectId">>): Promise<AddReposOutput>;
        remove(input: Omit<RemoveRepoInput, "projectId"> & Partial<Pick<RemoveRepoInput, "projectId">>): Promise<RemoveRepoOutput>;
        branches: {
            list(input: Omit<ListRepoBranchesInput, "projectId"> & Partial<Pick<ListRepoBranchesInput, "projectId">>): Promise<ListRepoBranchesOutput>;
        };
        baseBranch: {
            update(input: Omit<UpdateRepoBaseBranchInput, "projectId"> & Partial<Pick<UpdateRepoBaseBranchInput, "projectId">>): Promise<UpdateRepoBaseBranchOutput>;
        };
    };
    alertRules: {
        append(input: Omit<ContractInputs["alertRules"]["append"], "projectId"> & {
            projectId?: string;
        }): Promise<ContractOutputs["alertRules"]["append"]>;
        list(input?: ContractInputs["alertRules"]["list"]): Promise<ContractOutputs["alertRules"]["list"]>;
        options(input?: ContractInputs["alertRules"]["options"]): Promise<ContractOutputs["alertRules"]["options"]>;
        get(input: ContractInputs["alertRules"]["get"]): Promise<ContractOutputs["alertRules"]["get"]>;
        create(input: ContractInputs["alertRules"]["create"]): Promise<ContractOutputs["alertRules"]["create"]>;
        update(input: ContractInputs["alertRules"]["update"]): Promise<ContractOutputs["alertRules"]["update"]>;
        delete(input: ContractInputs["alertRules"]["delete"]): Promise<ContractOutputs["alertRules"]["delete"]>;
    };
    notificationDeliveryRules: {
        list(input?: Partial<ListDeliveryRulesInput>): Promise<ListDeliveryRulesOutput>;
        options(input?: Partial<ListDeliveryRulesInput>): Promise<DeliveryRuleOptionsOutput>;
        create(input: CreateDeliveryRuleInput): Promise<CreateDeliveryRuleOutput>;
        update(input: UpdateDeliveryRuleInput): Promise<UpdateDeliveryRuleOutput>;
        delete(input: DeleteDeliveryRuleInput): Promise<DeleteDeliveryRuleOutput>;
    };
    taskCreationRules: {
        list(input?: Partial<ListTaskCreationRulesInput>): Promise<ListTaskCreationRulesOutput>;
        get(input: Omit<GetTaskCreationRuleInput, "projectId"> & Partial<Pick<GetTaskCreationRuleInput, "projectId">>): Promise<GetTaskCreationRuleOutput>;
        create(input: Omit<CreateTaskCreationRuleInput, "projectId"> & Partial<Pick<CreateTaskCreationRuleInput, "projectId">>): Promise<CreateTaskCreationRuleOutput>;
        update(input: Omit<UpdateTaskCreationRuleInput, "projectId"> & Partial<Pick<UpdateTaskCreationRuleInput, "projectId">>): Promise<UpdateTaskCreationRuleOutput>;
        delete(input: Omit<DeleteTaskCreationRuleInput, "projectId"> & Partial<Pick<DeleteTaskCreationRuleInput, "projectId">>): Promise<DeleteTaskCreationRuleOutput>;
        reorder(input: Omit<ReorderTaskCreationRulesInput, "projectId"> & Partial<Pick<ReorderTaskCreationRulesInput, "projectId">>): Promise<ReorderTaskCreationRulesOutput>;
    };
    /** Status mapping between Sazabi issues and a task tracker's states. */
    taskStatusMapping: {
        get(input: GetTaskStatusMappingInput): Promise<GetTaskStatusMappingOutput>;
        options(input: TaskStatusMappingOptionsInput): Promise<TaskStatusMappingOptionsOutput>;
        update(input: UpdateTaskStatusMappingInput): Promise<UpdateTaskStatusMappingOutput>;
    };
    notificationChannels: {
        getProject(input?: Partial<GetProjectNotificationChannelsInput>): Promise<GetProjectNotificationChannelsOutput>;
    };
    webhooks: {
        list(input?: Partial<ListWebhooksInput>): Promise<ListWebhooksOutput>;
        get(input: GetWebhookInput): Promise<GetWebhookOutput>;
        create(input: CreateWebhookInput): Promise<CreateWebhookOutput>;
        update(input: UpdateWebhookInput): Promise<UpdateWebhookOutput>;
        delete(input: DeleteWebhookInput): Promise<DeleteWebhookOutput>;
        rotateSecret(input: RotateWebhookSecretInput): Promise<RotateWebhookSecretOutput>;
        enable(input: EnableWebhookInput): Promise<EnableWebhookOutput>;
        test(input: TestWebhookInput): Promise<TestWebhookOutput>;
        subscribe(input: SubscribeWebhookInput): Promise<SubscribeWebhookOutput>;
        unsubscribe(input: UnsubscribeWebhookInput): Promise<UnsubscribeWebhookOutput>;
        listDeliveries(input: ListWebhookDeliveriesInput): Promise<ListWebhookDeliveriesOutput>;
    };
}
/**
 * Deferred handle returned by async thread-creation operations.
 */
export interface DeferredHandle {
    result: ContractOutputs["messages"]["append"];
    poll(): Promise<ContractOutputs["messages"]["append"]>;
    waitForCompletion(options?: WaitForCompletionOptions): Promise<ContractOutputs["messages"]["append"]>;
}
/**
 * Creates a public API SDK client backed by oRPC's OpenAPI link.
 */
export declare const createClient: (options: CreateClientOptions) => PublicSdkClient;
/**
 * Starts a Better Auth device authorization flow.
 */
export declare const startDeviceAuthorization: (options?: StartDeviceAuthorizationOptions) => Promise<DeviceAuthorizationStart>;
/**
 * Polls a Better Auth device authorization flow for completion.
 */
export declare const pollDeviceAuthorization: (options: PollDeviceAuthorizationOptions) => Promise<DeviceAuthorizationPollResult>;
