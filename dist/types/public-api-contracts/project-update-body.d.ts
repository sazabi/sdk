import { z } from "zod";
export declare const UpdateProjectBodySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    componentLifecycleLocked: z.ZodOptional<z.ZodBoolean>;
    redactSensitiveData: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
