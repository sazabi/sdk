import type { Route } from "@orpc/contract";
import { z } from "zod";
export declare const UpdateOrganizationBodySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    logo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const UpdateProfileInputSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    image: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const requireUpdateFieldsInOpenApi: (...fields: string[]) => NonNullable<Route["spec"]>;
