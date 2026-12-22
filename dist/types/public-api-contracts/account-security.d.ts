export declare const getMySecurity: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    hasPassword: import("zod").ZodBoolean;
    twoFactor: import("zod").ZodObject<{
        enabled: import("zod").ZodBoolean;
        pending: import("zod").ZodBoolean;
    }, import("zod/v4/core").$strip>;
    stepUpMethods: import("zod").ZodArray<import("zod").ZodEnum<{
        backup_code: "backup_code";
        email_code: "email_code";
        password: "password";
        totp: "totp";
    }>>;
}, import("zod/v4/core").$strip>, "api">;
export declare const createMyStepUpEmailCode: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    operation: import("zod").ZodEnum<{
        "account.password.create": "account.password.create";
        "account.password.update": "account.password.update";
        "account.twoFactor.backupCodes.create": "account.twoFactor.backupCodes.create";
        "account.twoFactor.backupCodes.get": "account.twoFactor.backupCodes.get";
        "account.twoFactor.disable": "account.twoFactor.disable";
        "account.twoFactor.enable": "account.twoFactor.enable";
        "sso.breakGlass.setOwners": "sso.breakGlass.setOwners";
        "sso.connections.delete": "sso.connections.delete";
        "sso.connections.upsert": "sso.connections.upsert";
        "sso.domains.update": "sso.domains.update";
        "sso.scim.disable": "sso.scim.disable";
        "sso.scim.enable": "sso.scim.enable";
        "sso.scim.rotateToken": "sso.scim.rotateToken";
    }>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    email: import("zod").ZodString;
    expiresAt: import("zod").ZodString;
}, import("zod/v4/core").$strip>, "api">;
export declare const createMyStepUp: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    operation: import("zod").ZodEnum<{
        "account.password.create": "account.password.create";
        "account.password.update": "account.password.update";
        "account.twoFactor.backupCodes.create": "account.twoFactor.backupCodes.create";
        "account.twoFactor.backupCodes.get": "account.twoFactor.backupCodes.get";
        "account.twoFactor.disable": "account.twoFactor.disable";
        "account.twoFactor.enable": "account.twoFactor.enable";
        "sso.breakGlass.setOwners": "sso.breakGlass.setOwners";
        "sso.connections.delete": "sso.connections.delete";
        "sso.connections.upsert": "sso.connections.upsert";
        "sso.domains.update": "sso.domains.update";
        "sso.scim.disable": "sso.scim.disable";
        "sso.scim.enable": "sso.scim.enable";
        "sso.scim.rotateToken": "sso.scim.rotateToken";
    }>;
    method: import("zod").ZodEnum<{
        backup_code: "backup_code";
        email_code: "email_code";
        password: "password";
        totp: "totp";
    }>;
    code: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    stepUpToken: import("zod").ZodString;
    operation: import("zod").ZodEnum<{
        "account.password.create": "account.password.create";
        "account.password.update": "account.password.update";
        "account.twoFactor.backupCodes.create": "account.twoFactor.backupCodes.create";
        "account.twoFactor.backupCodes.get": "account.twoFactor.backupCodes.get";
        "account.twoFactor.disable": "account.twoFactor.disable";
        "account.twoFactor.enable": "account.twoFactor.enable";
        "sso.breakGlass.setOwners": "sso.breakGlass.setOwners";
        "sso.connections.delete": "sso.connections.delete";
        "sso.connections.upsert": "sso.connections.upsert";
        "sso.domains.update": "sso.domains.update";
        "sso.scim.disable": "sso.scim.disable";
        "sso.scim.enable": "sso.scim.enable";
        "sso.scim.rotateToken": "sso.scim.rotateToken";
    }>;
    expiresAt: import("zod").ZodString;
}, import("zod/v4/core").$strip>, "api">;
export declare const updateMyPassword: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    stepUpToken: import("zod").ZodOptional<import("zod").ZodString>;
    newPassword: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    success: import("zod").ZodLiteral<true>;
}, import("zod/v4/core").$strip>, "api">;
export declare const createMyPassword: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    stepUpToken: import("zod").ZodOptional<import("zod").ZodString>;
    newPassword: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    success: import("zod").ZodLiteral<true>;
}, import("zod/v4/core").$strip>, "api">;
export declare const enableMyTwoFactor: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    stepUpToken: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    totpUri: import("zod").ZodString;
    secret: import("zod").ZodString;
}, import("zod/v4/core").$strip>, "api">;
export declare const verifyMyTwoFactor: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    code: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    backupCodes: import("zod").ZodArray<import("zod").ZodString>;
    enabled: import("zod").ZodLiteral<true>;
}, import("zod/v4/core").$strip>, "api">;
export declare const disableMyTwoFactor: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    stepUpToken: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    success: import("zod").ZodLiteral<true>;
}, import("zod/v4/core").$strip>, "api">;
export declare const getMyTwoFactorBackupCodes: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    stepUpToken: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    backupCodes: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, "api">;
export declare const createMyTwoFactorBackupCodes: import("../orpc-contracts/index.js").OperationDefinition<import("zod").ZodObject<{
    stepUpToken: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    backupCodes: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, "api">;
