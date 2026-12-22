/** An operation that starts a flow a person finishes in a browser. */
export interface BrowserHandoff<Key extends string = string> {
    completedBy: "caller" | "link-holder";
    url: Key;
    attemptId?: Key;
    userCode?: Key;
}
interface PendingHandoff {
    status: "pending";
    url: string;
    attemptId?: string;
    userCode?: string;
    expiresAt?: string;
}
export declare const pendingHandoff: (descriptor: BrowserHandoff, output: Readonly<Record<string, unknown>>) => PendingHandoff;
export {};
