import { z } from "zod";
export declare const AttachmentIdsSchema: z.ZodOptional<z.ZodArray<z.ZodString>>;
export declare const AttachmentSizeSchema: z.ZodNumber;
export declare const MessageAttachmentSchema: z.ZodObject<{
    id: z.ZodString;
    originalName: z.ZodString;
    mimeType: z.ZodString;
    size: z.ZodNumber;
}, z.core.$strip>;
