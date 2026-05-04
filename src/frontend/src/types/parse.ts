export type ToolCategory =
  | "text-manipulation"
  | "structured-data"
  | "web-scraping"
  | "grammars"
  | "utilities";

export type ParseStatus =
  | "ok"
  | "error"
  | "timeout"
  | "rateLimited"
  | "toolNotFound"
  | "invalidParams";

export interface ParamSchema {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "boolean";
  placeholder?: string;
  options?: string[];
  required: boolean;
  description: string;
}

export interface ToolExample {
  label: string;
  input: string;
  params: Record<string, string>;
  output: string;
}

export interface ToolInfo {
  name: string;
  category: ToolCategory;
  runtime: "linux" | "python";
  description: string;
  longDescription: string;
  paramSchema: ParamSchema[];
  examples: ToolExample[];
  docUrl?: string;
}

export interface ParseRequest {
  tool: string;
  input: string;
  params: [string, string][];
}

export interface ParseResult {
  status: ParseStatus;
  output?: string;
  errorMessage?: string;
  durationMs: number;
}

export interface ChainStep {
  tool: string;
  input: string;
  params: [string, string][];
}

export interface ChainStepResult {
  step: number;
  tool: string;
  status: ParseStatus;
  output?: string;
  errorMessage?: string;
  durationMs: number;
}

export interface RateLimitInfo {
  remaining: number;
  resetMs: number;
}

export interface ParseResponse {
  result: ParseResult;
  rateLimit: RateLimitInfo;
}

export interface ChainResponse {
  results: ChainStepResult[];
  rateLimit: RateLimitInfo;
}

export interface ParseHistory {
  id: string;
  timestamp: number;
  tool: string;
  inputPreview: string;
  status: ParseStatus;
  durationMs: number;
  output?: string;
}
