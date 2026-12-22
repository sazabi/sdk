import type { z } from "zod";
import type { createMyStepUp } from "./account-security.js";
type StepUpInput = z.infer<(typeof createMyStepUp)["input"]>;
/** The public operations a step-up token can be issued for. */
export type StepUpOperation = StepUpInput["operation"];
/** The proofs that can be exchanged for a step-up token. */
export type StepUpMethod = StepUpInput["method"];
/** The published code of the "signed in as yourself" refusal. */
export declare const SIGNED_IN_USER_REQUIRED = "SIGNED_IN_USER_REQUIRED";
export declare const SIGNED_IN_USER_REQUIRED_MESSAGE = "Run this signed in as yourself.";
export declare const STEP_UP_DESCRIPTION = "Needs a step-up token. Call account.stepUp.create first, or call account.stepUp.emailCode.create then account.stepUp.create for email proof. Pass the returned stepUpToken. It expires in five minutes and works once for the named operation.";
export {};
