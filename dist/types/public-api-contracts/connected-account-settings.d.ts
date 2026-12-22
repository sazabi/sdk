import { z } from "zod";
export declare const prTokenPreferenceSchema: z.ZodEnum<{
    connected_account: "connected_account";
    github_app: "github_app";
}>;
export declare const ConnectedAccountSettingsSchema: z.ZodObject<{
    prTokenPreference: z.ZodEnum<{
        connected_account: "connected_account";
        github_app: "github_app";
    }>;
}, z.core.$strict>;
