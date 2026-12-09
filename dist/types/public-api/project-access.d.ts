import { z } from "zod";
export declare const projectsMembersList: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    members: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        userId: z.ZodString;
        role: z.ZodString;
        assignedByUserId: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
        userName: z.ZodNullable<z.ZodString>;
        userEmail: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const projectsMembersAdd: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    userId: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<{
        admin: "admin";
        member: "member";
        viewer: "viewer";
    }>>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "api">;
export declare const projectsMembersUpdateRole: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    userId: z.ZodString;
    role: z.ZodEnum<{
        admin: "admin";
        member: "member";
        viewer: "viewer";
    }>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>, "api">;
export declare const projectsMembersRemove: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    userId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
export declare const projectsAccessModeSet: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    accessMode: z.ZodEnum<{
        open: "open";
        restricted: "restricted";
    }>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    accessMode: z.ZodEnum<{
        open: "open";
        restricted: "restricted";
    }>;
}, z.core.$strip>, "api">;
export declare const projectsLogRetentionGet: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    projectId: z.ZodString;
    retentionDays: z.ZodNumber;
    effectiveRetentionDays: z.ZodNumber;
    planCapDays: z.ZodNullable<z.ZodNumber>;
    pendingRetentionDays: z.ZodNullable<z.ZodNumber>;
    pendingEffectiveAt: z.ZodNullable<z.ZodString>;
    defaultRetentionDays: z.ZodNumber;
    source: z.ZodLiteral<"default">;
    policyVersion: z.ZodString;
    updatedAt: z.ZodString;
    updatedByUserId: z.ZodNullable<z.ZodString>;
    supportedRetentionDays: z.ZodArray<z.ZodNumber>;
}, z.core.$strip>, "api">;
