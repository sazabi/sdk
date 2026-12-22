import { z } from "zod";
/**
 * What a request that names the project `all` is told. Leaving the project out
 * is how a read covers every project the caller can read; no value of the ID
 * stands in for that.
 */
export declare const OMIT_PROJECT_ID_MESSAGE = "omit projectId to read every project you can access";
/**
 * A project ID. A string that is not an ID is refused, and the literal `all`
 * is refused with the reason (omit the field) instead of a generic format error.
 */
export declare const projectIdSchema: z.ZodUUID;
