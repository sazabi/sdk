import { z } from "zod";
declare const CreateAttachmentInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attachmentName: z.ZodString;
    attachmentSize: z.ZodNumber;
    mimeType: z.ZodString;
}, z.core.$strip>;
declare const CreateAttachmentOutputSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    success: z.ZodLiteral<true>;
    attachmentKey: z.ZodString;
    uploadUrl: z.ZodString;
    mimeType: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<false>;
    error: z.ZodString;
}, z.core.$strip>], "success">;
declare const RegisterAttachmentInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attachmentKey: z.ZodString;
    originalName: z.ZodString;
    size: z.ZodNumber;
    mimeType: z.ZodString;
}, z.core.$strip>;
declare const RegisterAttachmentOutputSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    success: z.ZodLiteral<true>;
    attachmentId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<false>;
    error: z.ZodString;
}, z.core.$strip>], "success">;
export type CreateAttachmentInput = z.infer<typeof CreateAttachmentInputSchema>;
export type CreateAttachmentOutput = z.infer<typeof CreateAttachmentOutputSchema>;
export type RegisterAttachmentInput = z.infer<typeof RegisterAttachmentInputSchema>;
export type RegisterAttachmentOutput = z.infer<typeof RegisterAttachmentOutputSchema>;
export declare const createAttachment: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attachmentName: z.ZodString;
    attachmentSize: z.ZodNumber;
    mimeType: z.ZodString;
}, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
    success: z.ZodLiteral<true>;
    attachmentKey: z.ZodString;
    uploadUrl: z.ZodString;
    mimeType: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<false>;
    error: z.ZodString;
}, z.core.$strip>], "success">, "api">;
export declare const registerAttachment: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    attachmentKey: z.ZodString;
    originalName: z.ZodString;
    size: z.ZodNumber;
    mimeType: z.ZodString;
}, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
    success: z.ZodLiteral<true>;
    attachmentId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    success: z.ZodLiteral<false>;
    error: z.ZodString;
}, z.core.$strip>], "success">, "api">;
export {};
