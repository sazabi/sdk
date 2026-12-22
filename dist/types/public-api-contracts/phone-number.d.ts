import { z } from "zod";
export declare const getPhoneNumber: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{}, z.core.$strip>, z.ZodNullable<z.ZodObject<{
    phoneNumber: z.ZodString;
    verified: z.ZodBoolean;
}, z.core.$strip>>, "api">;
export declare const createPhoneNumber: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    phoneNumber: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    sent: z.ZodBoolean;
    unavailable: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, "api">;
export declare const verifyPhoneNumber: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    code: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    verified: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
export declare const removePhoneNumber: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{}, z.core.$strip>, z.ZodObject<{
    removed: z.ZodLiteral<true>;
}, z.core.$strip>, "api">;
