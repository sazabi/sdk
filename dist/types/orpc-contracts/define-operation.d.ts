import { type AnySchema } from "@orpc/contract";
import type { OperationDefinition } from "./types.js";
export type OperationDefinitionInput<InputSchema extends AnySchema, OutputSchema extends AnySchema, TBackend extends string> = Omit<OperationDefinition<InputSchema, OutputSchema, TBackend>, "contract" | "browserHandoff"> & {
    browserHandoff?: NoInfer<OperationDefinition<InputSchema, OutputSchema, TBackend>["browserHandoff"]>;
};
export declare const defineOperation: <InputSchema extends AnySchema, OutputSchema extends AnySchema, TBackend extends string>(definition: OperationDefinitionInput<InputSchema, OutputSchema, TBackend>) => OperationDefinition<InputSchema, OutputSchema, TBackend>;
