import { ParseStatus, ToolCategory } from "../backend";
import type { 
  ChainResponse,
  ParseRequest,
  ParseResponse,
  ToolInfo,
  backendInterface,
 } from "../backend";

const mockTools: ToolInfo[] = [
  {
    name: "jq",
    description: "Lightweight and flexible command-line JSON processor",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "filter", description: "jq filter expression", default: ".", required: true },
    ],
    examples: [
      {
        description: "Extract field from JSON",
        input: '{"name": "parse.agent", "version": "1.0"}',
        params: [["filter", ".name"]],
        output: '"parse.agent"',
      },
    ],
  },
  {
    name: "awk",
    description: "Pattern scanning and processing language",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "program", description: "AWK program string", required: true },
      { name: "fs", description: "Field separator", default: " ", required: false },
    ],
    examples: [
      {
        description: "Print second field",
        input: "hello world foo",
        params: [["program", "{print $2}"]],
        output: "world",
      },
    ],
  },
  {
    name: "grep",
    description: "Print lines that match patterns",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "pattern", description: "Regex pattern to match", required: true },
      { name: "flags", description: "Grep flags (e.g. -i -v)", default: "", required: false },
    ],
    examples: [
      {
        description: "Find lines with error",
        input: "info: started\nerror: failed\ninfo: done",
        params: [["pattern", "error"]],
        output: "error: failed",
      },
    ],
  },
  {
    name: "sed",
    description: "Stream editor for filtering and transforming text",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "script", description: "sed script expression", required: true },
    ],
    examples: [
      {
        description: "Replace text",
        input: "hello world",
        params: [["script", "s/world/parse.agent/"]],
        output: "hello parse.agent",
      },
    ],
  },
  {
    name: "yq",
    description: "YAML processor (like jq for YAML)",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "expression", description: "yq expression", default: ".", required: true },
    ],
    examples: [
      {
        description: "Extract YAML value",
        input: "name: parse.agent\nversion: 1.0",
        params: [["expression", ".name"]],
        output: "parse.agent",
      },
    ],
  },
  {
    name: "cut",
    description: "Remove sections from each line of files",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "fields", description: "Fields to cut (e.g. -f1,3)", required: true },
      { name: "delimiter", description: "Field delimiter", default: "\t", required: false },
    ],
    examples: [
      {
        description: "Cut first field",
        input: "a:b:c\nd:e:f",
        params: [["fields", "-f1"], ["delimiter", ":"]],
        output: "a\nd",
      },
    ],
  },
  {
    name: "tr",
    description: "Translate or delete characters",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "set1", description: "Characters to translate from", required: true },
      { name: "set2", description: "Characters to translate to", required: false },
    ],
    examples: [
      {
        description: "Uppercase text",
        input: "hello world",
        params: [["set1", "a-z"], ["set2", "A-Z"]],
        output: "HELLO WORLD",
      },
    ],
  },
  {
    name: "xmllint",
    description: "Parse and validate XML documents",
    category: ToolCategory.linux,
    paramSchema: [
      { name: "xpath", description: "XPath query", required: false },
    ],
    examples: [
      {
        description: "Format XML",
        input: "<root><item>test</item></root>",
        params: [],
        output: "<?xml version=\"1.0\"?>\n<root>\n  <item>test</item>\n</root>",
      },
    ],
  },
  {
    name: "json",
    description: "Python built-in JSON parsing and formatting",
    category: ToolCategory.python,
    paramSchema: [
      { name: "key", description: "Key to extract (dot notation)", required: false },
      { name: "pretty", description: "Pretty print output", default: "true", required: false },
    ],
    examples: [
      {
        description: "Pretty print JSON",
        input: '{"name":"parse.agent","tools":27}',
        params: [["pretty", "true"]],
        output: '{\n  "name": "parse.agent",\n  "tools": 27\n}',
      },
    ],
  },
  {
    name: "re",
    description: "Python regular expressions engine",
    category: ToolCategory.python,
    paramSchema: [
      { name: "pattern", description: "Regex pattern", required: true },
      { name: "flags", description: "Flags (e.g. IGNORECASE)", default: "", required: false },
    ],
    examples: [
      {
        description: "Extract email addresses",
        input: "Contact us at hello@parse.agent or support@parse.agent",
        params: [["pattern", "[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}"]],
        output: "['hello@parse.agent', 'support@parse.agent']",
      },
    ],
  },
  {
    name: "csv",
    description: "Python built-in CSV parsing",
    category: ToolCategory.python,
    paramSchema: [
      { name: "delimiter", description: "Field delimiter", default: ",", required: false },
      { name: "column", description: "Column name to extract", required: false },
    ],
    examples: [
      {
        description: "Parse CSV data",
        input: "name,age,city\nAlice,30,NYC\nBob,25,LA",
        params: [],
        output: "[{'name': 'Alice', 'age': '30', 'city': 'NYC'}, {'name': 'Bob', 'age': '25', 'city': 'LA'}]",
      },
    ],
  },
  {
    name: "beautifulsoup4",
    description: "HTML/XML scraping and parsing library",
    category: ToolCategory.python,
    paramSchema: [
      { name: "selector", description: "CSS selector or tag name", required: false },
      { name: "attr", description: "Attribute to extract", required: false },
    ],
    examples: [
      {
        description: "Extract all links",
        input: "<html><body><a href='/page1'>Page 1</a><a href='/page2'>Page 2</a></body></html>",
        params: [["selector", "a"], ["attr", "href"]],
        output: "['/page1', '/page2']",
      },
    ],
  },
];

export const mockBackend: backendInterface = {
  getTools: async () => mockTools,

  getTool: async (name: string) => mockTools.find((t) => t.name === name) ?? null,

  parse: async (req: ParseRequest, _sessionId: string): Promise<ParseResponse> => {
    const found = mockTools.find((t) => t.name === req.tool);
    if (!found) {
      return {
        result: {
          status: ParseStatus.toolNotFound,
          errorMessage: `Tool '${req.tool}' not found`,
          durationMs: BigInt(0),
        },
        rateLimit: { limitPerMinute: BigInt(60), remaining: BigInt(59), callsThisMinute: BigInt(1) },
      };
    }
    const example = found.examples[0];
    return {
      result: {
        status: ParseStatus.ok,
        output: example?.output ?? `[${req.tool}] processed: ${req.input.slice(0, 80)}`,
        durationMs: BigInt(12),
      },
      rateLimit: { limitPerMinute: BigInt(60), remaining: BigInt(59), callsThisMinute: BigInt(1) },
    };
  },

  parseChain: async (steps): Promise<ChainResponse> => {
    return {
      results: steps.map((step, i) => ({
        step: BigInt(i),
        tool: step.tool,
        status: ParseStatus.ok,
        output: `[${step.tool}] output for step ${i + 1}`,
        durationMs: BigInt(8),
      })),
      rateLimit: { limitPerMinute: BigInt(60), remaining: BigInt(58), callsThisMinute: BigInt(2) },
    };
  },
};
