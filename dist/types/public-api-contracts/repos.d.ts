import { z } from "zod";
/**
 * The forge provider ids on the wire, shared by every service contract.
 * Contracts may import only other contracts, so this mirrors
 * `FORGE_PROVIDER_IDS` in `@sazabi/forge-provider` instead of importing it;
 * no automated test catches the two lists drifting, so keep them in sync by
 * hand.
 */
export declare const ForgeProviderSchema: z.ZodEnum<{
    bitbucket: "bitbucket";
    gitcafe: "gitcafe";
    github: "github";
}>;
export type ForgeProvider = z.infer<typeof ForgeProviderSchema>;
export declare const RepoProviderSchema: z.ZodEnum<{
    bitbucket: "bitbucket";
    gitcafe: "gitcafe";
    github: "github";
}>;
export type RepoProvider = z.infer<typeof RepoProviderSchema>;
export declare const RepoSchema: z.ZodObject<{
    id: z.ZodString;
    accessSourceId: z.ZodString;
    source: z.ZodEnum<{
        githubApp: "githubApp";
        integration: "integration";
        personal: "personal";
    }>;
    sourceLabel: z.ZodString;
    provider: z.ZodEnum<{
        bitbucket: "bitbucket";
        gitcafe: "gitcafe";
        github: "github";
    }>;
    owner: z.ZodString;
    name: z.ZodString;
    fullName: z.ZodString;
    defaultBranch: z.ZodNullable<z.ZodString>;
    baseBranch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isPrivate: z.ZodBoolean;
    isArchived: z.ZodOptional<z.ZodBoolean>;
    linked: z.ZodBoolean;
}, z.core.$strip>;
export type Repo = z.infer<typeof RepoSchema>;
export declare const ListReposInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    includeArchived: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>;
export type ListReposInput = z.infer<typeof ListReposInputSchema>;
export declare const ListReposOutputSchema: z.ZodObject<{
    repos: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        accessSourceId: z.ZodString;
        source: z.ZodEnum<{
            githubApp: "githubApp";
            integration: "integration";
            personal: "personal";
        }>;
        sourceLabel: z.ZodString;
        provider: z.ZodEnum<{
            bitbucket: "bitbucket";
            gitcafe: "gitcafe";
            github: "github";
        }>;
        owner: z.ZodString;
        name: z.ZodString;
        fullName: z.ZodString;
        defaultBranch: z.ZodNullable<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isPrivate: z.ZodBoolean;
        isArchived: z.ZodOptional<z.ZodBoolean>;
        linked: z.ZodBoolean;
        projectId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListReposOutput = z.infer<typeof ListReposOutputSchema>;
export declare const AddReposInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    accessSourceIds: z.ZodArray<z.ZodString>;
    removeIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type AddReposInput = z.infer<typeof AddReposInputSchema>;
export declare const AddReposResultSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    accessSourceId: z.ZodString;
    status: z.ZodLiteral<"linked">;
    repoId: z.ZodString;
    mappingId: z.ZodString;
    freshlyLinked: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    accessSourceId: z.ZodString;
    status: z.ZodLiteral<"failed">;
    error: z.ZodObject<{
        code: z.ZodLiteral<"not_found">;
        message: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>], "status">;
export type AddReposResult = z.infer<typeof AddReposResultSchema>;
export declare const AddReposOutputSchema: z.ZodObject<{
    repos: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        accessSourceId: z.ZodString;
        source: z.ZodEnum<{
            githubApp: "githubApp";
            integration: "integration";
            personal: "personal";
        }>;
        sourceLabel: z.ZodString;
        provider: z.ZodEnum<{
            bitbucket: "bitbucket";
            gitcafe: "gitcafe";
            github: "github";
        }>;
        owner: z.ZodString;
        name: z.ZodString;
        fullName: z.ZodString;
        defaultBranch: z.ZodNullable<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isPrivate: z.ZodBoolean;
        isArchived: z.ZodOptional<z.ZodBoolean>;
        linked: z.ZodBoolean;
    }, z.core.$strip>>;
    results: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        accessSourceId: z.ZodString;
        status: z.ZodLiteral<"linked">;
        repoId: z.ZodString;
        mappingId: z.ZodString;
        freshlyLinked: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        accessSourceId: z.ZodString;
        status: z.ZodLiteral<"failed">;
        error: z.ZodObject<{
            code: z.ZodLiteral<"not_found">;
            message: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>], "status">>;
}, z.core.$strip>;
export type AddReposOutput = z.infer<typeof AddReposOutputSchema>;
export declare const RemoveRepoInputSchema: z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type RemoveRepoInput = z.infer<typeof RemoveRepoInputSchema>;
export declare const RemoveRepoOutputSchema: z.ZodVoid;
export type RemoveRepoOutput = z.infer<typeof RemoveRepoOutputSchema>;
export declare const listRepos: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    includeArchived: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>, z.ZodObject<{
    repos: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        accessSourceId: z.ZodString;
        source: z.ZodEnum<{
            githubApp: "githubApp";
            integration: "integration";
            personal: "personal";
        }>;
        sourceLabel: z.ZodString;
        provider: z.ZodEnum<{
            bitbucket: "bitbucket";
            gitcafe: "gitcafe";
            github: "github";
        }>;
        owner: z.ZodString;
        name: z.ZodString;
        fullName: z.ZodString;
        defaultBranch: z.ZodNullable<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isPrivate: z.ZodBoolean;
        isArchived: z.ZodOptional<z.ZodBoolean>;
        linked: z.ZodBoolean;
        projectId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const addRepos: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    accessSourceIds: z.ZodArray<z.ZodString>;
    removeIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>, z.ZodObject<{
    repos: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        accessSourceId: z.ZodString;
        source: z.ZodEnum<{
            githubApp: "githubApp";
            integration: "integration";
            personal: "personal";
        }>;
        sourceLabel: z.ZodString;
        provider: z.ZodEnum<{
            bitbucket: "bitbucket";
            gitcafe: "gitcafe";
            github: "github";
        }>;
        owner: z.ZodString;
        name: z.ZodString;
        fullName: z.ZodString;
        defaultBranch: z.ZodNullable<z.ZodString>;
        baseBranch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isPrivate: z.ZodBoolean;
        isArchived: z.ZodOptional<z.ZodBoolean>;
        linked: z.ZodBoolean;
    }, z.core.$strip>>;
    results: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        accessSourceId: z.ZodString;
        status: z.ZodLiteral<"linked">;
        repoId: z.ZodString;
        mappingId: z.ZodString;
        freshlyLinked: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        accessSourceId: z.ZodString;
        status: z.ZodLiteral<"failed">;
        error: z.ZodObject<{
            code: z.ZodLiteral<"not_found">;
            message: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>], "status">>;
}, z.core.$strip>, "api">;
export declare const removeRepo: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    id: z.ZodString;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodVoid, "api">;
export declare const GetRepoCapacityInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const GetRepoCapacityOutputSchema: z.ZodObject<{
    current: z.ZodNumber;
    countedRepoIds: z.ZodArray<z.ZodString>;
    exclusivelyMappedRepoIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type GetRepoCapacityInput = z.infer<typeof GetRepoCapacityInputSchema>;
export type GetRepoCapacityOutput = z.infer<typeof GetRepoCapacityOutputSchema>;
export declare const getRepoCapacity: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    current: z.ZodNumber;
    countedRepoIds: z.ZodArray<z.ZodString>;
    exclusivelyMappedRepoIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>, "api">;
declare const ListRepoBranchesInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    repoId: z.ZodString;
    search: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const ListRepoBranchesOutputSchema: z.ZodObject<{
    baseBranch: z.ZodNullable<z.ZodString>;
    defaultBranch: z.ZodNullable<z.ZodString>;
    branches: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type ListRepoBranchesInput = z.infer<typeof ListRepoBranchesInputSchema>;
export type ListRepoBranchesOutput = z.infer<typeof ListRepoBranchesOutputSchema>;
export declare const listRepoBranches: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    repoId: z.ZodString;
    search: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    baseBranch: z.ZodNullable<z.ZodString>;
    defaultBranch: z.ZodNullable<z.ZodString>;
    branches: z.ZodArray<z.ZodString>;
}, z.core.$strip>, "api">;
declare const UpdateRepoBaseBranchInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    repoId: z.ZodString;
    baseBranch: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
declare const UpdateRepoBaseBranchOutputSchema: z.ZodObject<{
    baseBranch: z.ZodNullable<z.ZodString>;
    defaultBranch: z.ZodNullable<z.ZodString>;
    fullName: z.ZodString;
}, z.core.$strip>;
export type UpdateRepoBaseBranchInput = z.infer<typeof UpdateRepoBaseBranchInputSchema>;
export type UpdateRepoBaseBranchOutput = z.infer<typeof UpdateRepoBaseBranchOutputSchema>;
export declare const REPOSITORY_BRANCH_NOT_FOUND_REASON = "repository_branch_not_found";
export declare const updateRepoBaseBranch: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    repoId: z.ZodString;
    baseBranch: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    baseBranch: z.ZodNullable<z.ZodString>;
    defaultBranch: z.ZodNullable<z.ZodString>;
    fullName: z.ZodString;
}, z.core.$strip>, "api">;
export {};
