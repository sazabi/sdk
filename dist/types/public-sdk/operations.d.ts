import type { BrowserHandoff } from "../orpc-contracts/index.js";
type JsonSchema = boolean | Readonly<Record<string, unknown>>;
export interface PublicSdkOperation {
    operationId: string;
    method: string;
    path: string;
    summary?: string;
    description: string;
    deprecated: boolean;
    input: {
        path?: JsonSchema;
        query?: JsonSchema;
        body?: JsonSchema;
    };
    pagination: "none" | "cursor" | "page";
    readOnly: boolean;
    destructive: boolean;
    browserHandoff?: BrowserHandoff;
    requiresConfirmation: boolean;
}
export declare const operations: {
    list: () => readonly PublicSdkOperation[];
    get: (operationId: string) => PublicSdkOperation | undefined;
};
export {};
