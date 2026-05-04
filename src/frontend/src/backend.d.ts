import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ParamSchema {
    name: string;
    description: string;
    default?: string;
    required: boolean;
}
export interface ChainStepResult {
    status: ParseStatus;
    output?: string;
    errorMessage?: string;
    step: bigint;
    tool: string;
    durationMs: bigint;
}
export interface ToolInfo {
    paramSchema: Array<ParamSchema>;
    name: string;
    description: string;
    category: ToolCategory;
    examples: Array<ToolExample>;
}
export interface ParseResult {
    status: ParseStatus;
    output?: string;
    errorMessage?: string;
    durationMs: bigint;
}
export interface RateLimitInfo {
    limitPerMinute: bigint;
    remaining: bigint;
    callsThisMinute: bigint;
}
export interface ParseRequest {
    tool: string;
    input: string;
    params: Array<[string, string]>;
}
export interface ChainResponse {
    results: Array<ChainStepResult>;
    rateLimit: RateLimitInfo;
}
export interface ChainStep {
    tool: string;
    input: string;
    params: Array<[string, string]>;
}
export interface ParseResponse {
    result: ParseResult;
    rateLimit: RateLimitInfo;
}
export interface ToolExample {
    output: string;
    description: string;
    input: string;
    params: Array<[string, string]>;
}
export enum ParseStatus {
    ok = "ok",
    error = "error",
    toolNotFound = "toolNotFound",
    rateLimited = "rateLimited",
    timeout = "timeout",
    invalidParams = "invalidParams"
}
export enum ToolCategory {
    linux = "linux",
    python = "python"
}
export interface backendInterface {
    getTool(name: string): Promise<ToolInfo | null>;
    getTools(): Promise<Array<ToolInfo>>;
    parse(req: ParseRequest, sessionId: string): Promise<ParseResponse>;
    parseChain(steps: Array<ChainStep>, sessionId: string): Promise<ChainResponse>;
}
