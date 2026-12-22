import { z } from "zod";
export declare const THREAD_UPDATE_REQUIRED = "Nothing to update. Send status, title, or both.";
export declare const ThreadTitleSchema: z.ZodString;
export declare const ThreadUpdateFieldsSchema: z.ZodObject<{
    status: z.ZodOptional<z.ZodEnum<{
        archived: "archived";
        regular: "regular";
    }>>;
    title: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
