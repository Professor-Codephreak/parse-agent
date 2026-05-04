import type { ToolInfo } from "@/types/parse";

export const TOOLS: ToolInfo[] = [
  // ── TEXT MANIPULATION ─────────────────────────────────────────
  {
    name: "awk",
    category: "text-manipulation",
    runtime: "linux",
    description: "Field-based text parsing and transformation",
    longDescription:
      "AWK processes records line by line, splitting fields by delimiter. Ideal for extracting columns, arithmetic on fields, and conditional logic.",
    paramSchema: [
      {
        name: "program",
        label: "AWK Program",
        type: "textarea",
        placeholder: "{ print $1, $3 }",
        required: true,
        description: "The AWK program to run against each line",
      },
      {
        name: "field_sep",
        label: "Field Separator",
        type: "text",
        placeholder: " ",
        required: false,
        description: "Input field separator (default: whitespace)",
      },
    ],
    examples: [
      {
        label: "Extract 1st and 3rd columns",
        input: "alice 30 engineer\nbob 25 designer\ncarol 28 developer",
        params: { program: "{ print $1, $3 }" },
        output: "alice engineer\nbob designer\ncarol developer",
      },
      {
        label: "Sum a column",
        input: "10\n20\n30\n40",
        params: { program: "{ sum += $1 } END { print sum }" },
        output: "100",
      },
    ],
  },
  {
    name: "sed",
    category: "text-manipulation",
    runtime: "linux",
    description: "Stream editing with regex substitution",
    longDescription:
      "sed applies edit commands to each line of input. Most commonly used for s/pattern/replacement/ substitutions and line deletion.",
    paramSchema: [
      {
        name: "expression",
        label: "Expression (-e)",
        type: "text",
        placeholder: "s/foo/bar/g",
        required: true,
        description: "sed expression, e.g. s/old/new/g or /pattern/d",
      },
    ],
    examples: [
      {
        label: "Replace word globally",
        input: "hello world\nhello universe",
        params: { expression: "s/hello/hi/g" },
        output: "hi world\nhi universe",
      },
    ],
  },
  {
    name: "grep",
    category: "text-manipulation",
    runtime: "linux",
    description: "Pattern matching and line filtering",
    longDescription:
      "grep searches input for lines matching a regex pattern. Supports fixed strings, extended regex, and Perl-compatible patterns.",
    paramSchema: [
      {
        name: "pattern",
        label: "Pattern",
        type: "text",
        placeholder: "ERROR|WARN",
        required: true,
        description: "Regex pattern to search for",
      },
      {
        name: "flags",
        label: "Flags",
        type: "text",
        placeholder: "-i -v",
        required: false,
        description: "-i (case insensitive), -v (invert match), -E (extended)",
      },
    ],
    examples: [
      {
        label: "Filter error lines",
        input: "INFO: started\nERROR: disk full\nINFO: running\nWARN: low mem",
        params: { pattern: "ERROR|WARN" },
        output: "ERROR: disk full\nWARN: low mem",
      },
    ],
  },
  {
    name: "ripgrep",
    category: "text-manipulation",
    runtime: "linux",
    description: "Fast regex search, Rust-powered grep alternative",
    longDescription:
      "rg (ripgrep) is a line-oriented search tool with sensible defaults, PCRE2 support, and much faster performance than grep on large inputs.",
    paramSchema: [
      {
        name: "pattern",
        label: "Pattern",
        type: "text",
        placeholder: "user_id=\\d+",
        required: true,
        description: "PCRE2 regex pattern",
      },
      {
        name: "flags",
        label: "Flags",
        type: "text",
        placeholder: "-i",
        required: false,
        description: "-i (case insensitive), -o (only matching), -c (count)",
      },
    ],
    examples: [
      {
        label: "Extract user IDs",
        input:
          "[2024-01-01] user_id=42 action=login\n[2024-01-01] user_id=99 action=logout",
        params: { pattern: "user_id=\\d+", flags: "-o" },
        output: "user_id=42\nuser_id=99",
      },
    ],
  },
  {
    name: "cut",
    category: "text-manipulation",
    runtime: "linux",
    description: "Extract fields/columns from delimited text",
    longDescription:
      "cut selects byte, character, or field ranges from each line. Perfect for CSV-like data with a fixed delimiter.",
    paramSchema: [
      {
        name: "fields",
        label: "Fields (-f)",
        type: "text",
        placeholder: "1,3-5",
        required: true,
        description: "Field numbers or ranges (1-indexed), comma separated",
      },
      {
        name: "delimiter",
        label: "Delimiter (-d)",
        type: "text",
        placeholder: ",",
        required: false,
        description: "Field delimiter (default: tab)",
      },
    ],
    examples: [
      {
        label: "Extract name and email from CSV",
        input: "alice,30,alice@example.com\nbob,25,bob@example.com",
        params: { fields: "1,3", delimiter: "," },
        output: "alice,alice@example.com\nbob,bob@example.com",
      },
    ],
  },
  {
    name: "tr",
    category: "text-manipulation",
    runtime: "linux",
    description: "Translate or delete characters",
    longDescription:
      "tr reads from stdin and translates, squeezes, or deletes characters. Useful for case conversion, removing newlines, and character replacement.",
    paramSchema: [
      {
        name: "set1",
        label: "Source Set",
        type: "text",
        placeholder: "a-z",
        required: true,
        description: "Characters to translate from",
      },
      {
        name: "set2",
        label: "Target Set",
        type: "text",
        placeholder: "A-Z",
        required: false,
        description: "Characters to translate to (omit with -d flag)",
      },
      {
        name: "flags",
        label: "Flags",
        type: "text",
        placeholder: "-d",
        required: false,
        description: "-d (delete), -s (squeeze)",
      },
    ],
    examples: [
      {
        label: "Uppercase conversion",
        input: "hello world",
        params: { set1: "a-z", set2: "A-Z" },
        output: "HELLO WORLD",
      },
    ],
  },
  {
    name: "gawk",
    category: "text-manipulation",
    runtime: "linux",
    description: "Extended AWK with built-in functions",
    longDescription:
      "GNU awk extends standard AWK with built-in numeric functions, time functions, and the patsplit() and gensub() helpers.",
    paramSchema: [
      {
        name: "program",
        label: "GAWK Program",
        type: "textarea",
        placeholder: '{ printf "%s\\n", toupper($0) }',
        required: true,
        description: "The GAWK program expression",
      },
    ],
    examples: [
      {
        label: "Uppercase each line",
        input: "hello\nworld",
        params: { program: "{ print toupper($0) }" },
        output: "HELLO\nWORLD",
      },
    ],
  },
  {
    name: "xargs",
    category: "utilities",
    runtime: "linux",
    description: "Build and execute commands from parsed input",
    longDescription:
      "xargs reads items from stdin and passes them as arguments to a command, enabling parallelism and list-based command construction.",
    paramSchema: [
      {
        name: "command",
        label: "Command",
        type: "text",
        placeholder: "echo",
        required: true,
        description: "Command to run on each item",
      },
      {
        name: "delimiter",
        label: "Delimiter (-d)",
        type: "text",
        placeholder: "\\n",
        required: false,
        description: "Input delimiter (default: whitespace)",
      },
    ],
    examples: [
      {
        label: "Echo each line",
        input: "alpha\nbeta\ngamma",
        params: { command: "echo", delimiter: "\\n" },
        output: "alpha\nbeta\ngamma",
      },
    ],
  },

  // ── STRUCTURED DATA ───────────────────────────────────────────
  {
    name: "jq",
    category: "structured-data",
    runtime: "linux",
    description: "Parse and query JSON from the command line",
    longDescription:
      "jq is a lightweight and flexible command-line JSON processor. It can slice, filter, map, and transform structured JSON data.",
    paramSchema: [
      {
        name: "filter",
        label: "jq Filter",
        type: "text",
        placeholder: ".users[] | .name",
        required: true,
        description: "jq filter expression",
      },
      {
        name: "flags",
        label: "Flags",
        type: "text",
        placeholder: "-r",
        required: false,
        description: "-r (raw output), -c (compact), -e (exit status)",
      },
    ],
    examples: [
      {
        label: "Extract names from users array",
        input: '{"users":[{"name":"Alice","age":30},{"name":"Bob","age":25}]}',
        params: { filter: ".users[] | .name", flags: "-r" },
        output: "Alice\nBob",
      },
    ],
  },
  {
    name: "yq",
    category: "structured-data",
    runtime: "linux",
    description: "Parse and query YAML (like jq for YAML)",
    longDescription:
      "yq is a portable YAML/JSON/XML processor. Uses jq-like syntax to slice and transform YAML documents.",
    paramSchema: [
      {
        name: "expression",
        label: "yq Expression",
        type: "text",
        placeholder: ".services.*.image",
        required: true,
        description: "yq path expression",
      },
    ],
    examples: [
      {
        label: "Get all container images",
        input:
          "services:\n  web:\n    image: nginx:latest\n  db:\n    image: postgres:15",
        params: { expression: ".services.*.image" },
        output: "nginx:latest\npostgres:15",
      },
    ],
  },
  {
    name: "xmllint",
    category: "structured-data",
    runtime: "linux",
    description: "Parse, validate, and query XML",
    longDescription:
      "xmllint validates XML documents and can run XPath queries. Part of libxml2, the standard Linux XML toolkit.",
    paramSchema: [
      {
        name: "xpath",
        label: "XPath Query",
        type: "text",
        placeholder: "//item/title/text()",
        required: false,
        description: "XPath expression (leave blank to pretty-print)",
      },
    ],
    examples: [
      {
        label: "Extract title text nodes",
        input:
          "<feed><item><title>Post A</title></item><item><title>Post B</title></item></feed>",
        params: { xpath: "//item/title/text()" },
        output: "Post A\nPost B",
      },
    ],
  },
  {
    name: "csvkit",
    category: "structured-data",
    runtime: "linux",
    description: "Parse and manipulate CSV files",
    longDescription:
      "csvkit is a suite of command-line tools for converting, querying, and analyzing CSV files. Includes csvstat, csvcut, and sql2csv.",
    paramSchema: [
      {
        name: "columns",
        label: "Columns (-c)",
        type: "text",
        placeholder: "1,3",
        required: false,
        description: "Column positions (1-indexed) or names",
      },
      {
        name: "query",
        label: "SQL Query",
        type: "text",
        placeholder: "SELECT name, age FROM stdin WHERE age > 25",
        required: false,
        description: "SQL query to run against CSV as a table",
      },
    ],
    examples: [
      {
        label: "Select specific columns",
        input: "name,age,city\nalice,30,NYC\nbob,25,LA",
        params: { columns: "1,3" },
        output: "name,city\nalice,NYC\nbob,LA",
      },
    ],
  },
  {
    name: "json",
    category: "structured-data",
    runtime: "python",
    description: "Python built-in JSON parsing and formatting",
    longDescription:
      "Python's json module parses JSON strings into Python objects and serializes them back. Useful for validation and pretty-printing.",
    paramSchema: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["pretty-print", "minify", "validate", "extract-keys"],
        required: true,
        description: "JSON operation to apply",
      },
      {
        name: "jpath",
        label: "Key Path",
        type: "text",
        placeholder: "user.address.city",
        required: false,
        description: "Dot-separated key path (for extract-keys)",
      },
    ],
    examples: [
      {
        label: "Pretty-print JSON",
        input: '{"name":"Alice","age":30,"active":true}',
        params: { operation: "pretty-print" },
        output: '{\n  "name": "Alice",\n  "age": 30,\n  "active": true\n}',
      },
    ],
  },
  {
    name: "PyYAML",
    category: "structured-data",
    runtime: "python",
    description: "Parse YAML files in Python",
    longDescription:
      "PyYAML provides safe and full YAML 1.1 parsing and emitting. Works with anchors, aliases, and multi-document streams.",
    paramSchema: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["parse", "to-json", "validate"],
        required: true,
        description: "YAML operation",
      },
    ],
    examples: [
      {
        label: "Convert YAML to JSON",
        input: "name: Alice\nage: 30\nroles:\n  - admin\n  - user",
        params: { operation: "to-json" },
        output: '{"name": "Alice", "age": 30, "roles": ["admin", "user"]}',
      },
    ],
  },
  {
    name: "tomllib",
    category: "structured-data",
    runtime: "python",
    description: "Parse TOML configuration files (Python 3.11+)",
    longDescription:
      "tomllib is Python's built-in TOML parser (3.11+). Reads TOML spec 1.0 data into Python dicts, lists, and primitives.",
    paramSchema: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["parse", "to-json", "validate"],
        required: true,
        description: "TOML operation",
      },
    ],
    examples: [
      {
        label: "Parse pyproject.toml style",
        input:
          '[project]\nname = "myapp"\nversion = "1.0.0"\ndependencies = ["requests", "click"]',
        params: { operation: "parse" },
        output:
          '{"project": {"name": "myapp", "version": "1.0.0", "dependencies": ["requests", "click"]}}',
      },
    ],
  },
  {
    name: "pandas",
    category: "structured-data",
    runtime: "python",
    description: "Parse structured data: CSV, Excel, JSON, Parquet",
    longDescription:
      "pandas DataFrame operations for tabular data: filtering, groupby, pivot, merge, describe statistics, and export.",
    paramSchema: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["describe", "head", "filter", "groupby", "to-json"],
        required: true,
        description: "pandas operation",
      },
      {
        name: "expression",
        label: "Expression",
        type: "text",
        placeholder: "age > 25",
        required: false,
        description: "Filter condition or groupby column",
      },
    ],
    examples: [
      {
        label: "Describe CSV statistics",
        input: "name,age,salary\nalice,30,90000\nbob,25,75000\ncarol,35,110000",
        params: { operation: "describe" },
        output:
          "       age         salary\ncount  3.0       3.000000\nmean  30.0   91666.666667\nstd    5.0   17559.720316",
      },
    ],
  },
  {
    name: "xml.etree",
    category: "structured-data",
    runtime: "python",
    description: "Python built-in XML parsing with ElementTree",
    longDescription:
      "xml.etree.ElementTree provides a simple API for XML parsing, element traversal, and XPath-like find() queries.",
    paramSchema: [
      {
        name: "xpath",
        label: "XPath Expression",
        type: "text",
        placeholder: ".//item/title",
        required: false,
        description: "ElementTree XPath (subset)",
      },
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["pretty-print", "xpath-query", "to-dict"],
        required: true,
        description: "XML operation",
      },
    ],
    examples: [
      {
        label: "Extract title elements",
        input:
          "<root><item><title>Alpha</title></item><item><title>Beta</title></item></root>",
        params: { xpath: ".//title", operation: "xpath-query" },
        output: "Alpha\nBeta",
      },
    ],
  },

  // ── WEB SCRAPING ─────────────────────────────────────────────
  {
    name: "BeautifulSoup4",
    category: "web-scraping",
    runtime: "python",
    description: "HTML/XML scraping and parsing",
    longDescription:
      "BeautifulSoup parses HTML and XML, navigating the parse tree with CSS selectors or tag traversal. Handles malformed markup gracefully.",
    paramSchema: [
      {
        name: "selector",
        label: "CSS Selector",
        type: "text",
        placeholder: "div.article h2",
        required: false,
        description: "CSS selector to find elements",
      },
      {
        name: "attribute",
        label: "Extract Attribute",
        type: "text",
        placeholder: "href",
        required: false,
        description:
          "Attribute to extract (e.g. href, src). Leave blank for text.",
      },
    ],
    examples: [
      {
        label: "Extract all links",
        input:
          "<html><body><a href='/about'>About</a><a href='/contact'>Contact</a></body></html>",
        params: { selector: "a", attribute: "href" },
        output: "/about\n/contact",
      },
    ],
  },
  {
    name: "lxml",
    category: "web-scraping",
    runtime: "python",
    description: "Fast XML/HTML parsing with XPath support",
    longDescription:
      "lxml binds to libxml2 and libxslt providing fast, compliant HTML/XML parsing with full XPath 1.0 and CSS selector support.",
    paramSchema: [
      {
        name: "xpath",
        label: "XPath",
        type: "text",
        placeholder: "//a/@href",
        required: false,
        description: "XPath 1.0 expression",
      },
      {
        name: "parser",
        label: "Parser",
        type: "select",
        options: ["html", "xml"],
        required: true,
        description: "HTML or strict XML parser",
      },
    ],
    examples: [
      {
        label: "Extract hrefs",
        input:
          "<html><body><a href='https://example.com'>Link</a></body></html>",
        params: { xpath: "//a/@href", parser: "html" },
        output: "https://example.com",
      },
    ],
  },
  {
    name: "html.parser",
    category: "web-scraping",
    runtime: "python",
    description: "Python built-in HTML parser",
    longDescription:
      "html.parser is Python's built-in HTML parser. It fires event callbacks (handle_starttag, handle_data) as it streams through HTML.",
    paramSchema: [
      {
        name: "extract",
        label: "Extract",
        type: "select",
        options: ["text", "links", "images", "headings", "structure"],
        required: true,
        description: "What to extract from the HTML",
      },
    ],
    examples: [
      {
        label: "Extract text content",
        input:
          "<html><head><title>Test</title></head><body><p>Hello <b>world</b>!</p></body></html>",
        params: { extract: "text" },
        output: "Test\nHello world!",
      },
    ],
  },

  // ── GRAMMARS ─────────────────────────────────────────────────
  {
    name: "re",
    category: "grammars",
    runtime: "python",
    description: "Python built-in regex parsing (re module)",
    longDescription:
      "Python's re module supports full PCRE-style regex with named groups, lookaheads, and flags. Use re.findall, re.match, re.sub.",
    paramSchema: [
      {
        name: "pattern",
        label: "Pattern",
        type: "text",
        placeholder: "(?P<year>\\d{4})-(?P<month>\\d{2})",
        required: true,
        description: "Python regex pattern",
      },
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["findall", "match", "search", "sub", "split"],
        required: true,
        description: "re function to apply",
      },
      {
        name: "replacement",
        label: "Replacement (sub only)",
        type: "text",
        placeholder: "REDACTED",
        required: false,
        description: "Replacement string for re.sub",
      },
    ],
    examples: [
      {
        label: "Extract all dates",
        input: "Events: 2024-01-15 and 2024-03-22 were notable.",
        params: { pattern: "\\d{4}-\\d{2}-\\d{2}", operation: "findall" },
        output: '["2024-01-15", "2024-03-22"]',
      },
    ],
  },
  {
    name: "pyparsing",
    category: "grammars",
    runtime: "python",
    description: "Build custom parsers with a grammar DSL",
    longDescription:
      "pyparsing lets you define grammars purely in Python using combinators. No separate grammar file needed — parse expressions compose naturally.",
    paramSchema: [
      {
        name: "grammar",
        label: "Grammar Expression",
        type: "textarea",
        placeholder: "Word + Suppress(':') + restOfLine",
        required: true,
        description: "pyparsing grammar as Python expression",
      },
    ],
    examples: [
      {
        label: "Parse key-value pairs",
        input: "name: Alice\nage: 30\ncity: New York",
        params: { grammar: "Word(alphas) + Suppress(':') + restOfLine" },
        output: "[['name', ' Alice'], ['age', ' 30'], ['city', ' New York']]",
      },
    ],
  },
  {
    name: "PLY",
    category: "grammars",
    runtime: "python",
    description: "Lex/Yacc-style parser for custom languages",
    longDescription:
      "PLY implements lex and yacc in Python, supporting tokenization with regex rules and LALR(1) grammar parsing for custom DSLs.",
    paramSchema: [
      {
        name: "tokens",
        label: "Token Rules (JSON)",
        type: "textarea",
        placeholder: '[{"name":"NUMBER","pattern":"\\\\d+"}]',
        required: true,
        description: "JSON array of {name, pattern} token definitions",
      },
      {
        name: "grammar",
        label: "Grammar Rules",
        type: "textarea",
        placeholder: "expr : expr PLUS term",
        required: true,
        description: "BNF-style grammar rules (one per line)",
      },
    ],
    examples: [
      {
        label: "Tokenize arithmetic",
        input: "3 + 4 * 2",
        params: {
          tokens:
            '[{"name":"NUMBER","pattern":"\\d+"},{"name":"PLUS","pattern":"\\+"},{"name":"TIMES","pattern":"\\*"}]',
          grammar: "expr : NUMBER PLUS NUMBER",
        },
        output:
          "[('NUMBER','3'), ('PLUS','+'), ('NUMBER','4'), ('TIMES','*'), ('NUMBER','2')]",
      },
    ],
  },
  {
    name: "ANTLR4",
    category: "grammars",
    runtime: "python",
    description: "Full parser generator for complex grammars",
    longDescription:
      "ANTLR4 generates parsers from .g4 grammar files, producing LL(*) parsers. The Python runtime allows direct tree walking and listeners.",
    paramSchema: [
      {
        name: "grammar",
        label: ".g4 Grammar",
        type: "textarea",
        placeholder:
          "grammar Calc;\nexpr: expr op=('+'|'-') term | term;\nterm: INT;\nINT: [0-9]+;",
        required: true,
        description: "ANTLR4 .g4 grammar definition",
      },
      {
        name: "start_rule",
        label: "Start Rule",
        type: "text",
        placeholder: "expr",
        required: true,
        description: "Root grammar rule to start parsing",
      },
    ],
    examples: [
      {
        label: "Parse simple arithmetic",
        input: "1 + 2 + 3",
        params: {
          grammar:
            "grammar Calc;\nprog: stat+;\nstat: expr NEWLINE;\nexpr: expr '+' expr | INT;\nINT: [0-9]+;\nNEWLINE: [\\r\\n]+;",
          start_rule: "prog",
        },
        output:
          "(prog (stat (expr (expr 1) + (expr (expr 2) + (expr 3))) \\n))",
      },
    ],
  },
  {
    name: "parso",
    category: "grammars",
    runtime: "python",
    description: "Parse Python source code with error recovery",
    longDescription:
      "parso parses Python source into a CST (concrete syntax tree), supporting all Python versions and error recovery for partial code.",
    paramSchema: [
      {
        name: "version",
        label: "Python Version",
        type: "select",
        options: ["3.12", "3.11", "3.10", "3.9", "3.8"],
        required: false,
        description: "Target Python version for grammar",
      },
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: [
          "parse",
          "list-errors",
          "extract-functions",
          "extract-classes",
        ],
        required: true,
        description: "What to extract from the parse tree",
      },
    ],
    examples: [
      {
        label: "Extract function names",
        input:
          "def greet(name):\n    return f'Hello {name}'\n\ndef farewell(name):\n    return f'Bye {name}'",
        params: { operation: "extract-functions", version: "3.11" },
        output: "greet\nfarewell",
      },
    ],
  },
  {
    name: "ast",
    category: "grammars",
    runtime: "python",
    description: "Python built-in AST parser",
    longDescription:
      "ast.parse() compiles Python source into an Abstract Syntax Tree. Walk the tree with NodeVisitor to analyze or transform Python code.",
    paramSchema: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: [
          "dump",
          "list-functions",
          "list-classes",
          "list-imports",
          "count-nodes",
        ],
        required: true,
        description: "AST operation",
      },
    ],
    examples: [
      {
        label: "List all imports",
        input:
          "import os\nimport sys\nfrom pathlib import Path\nfrom typing import List, Dict",
        params: { operation: "list-imports" },
        output:
          "import os\nimport sys\nfrom pathlib import Path\nfrom typing import List, Dict",
      },
    ],
  },

  // ── UTILITIES ────────────────────────────────────────────────
  {
    name: "argparse",
    category: "utilities",
    runtime: "python",
    description: "Parse command-line argument strings",
    longDescription:
      "argparse parses argument strings and generates help text. Use this tool to validate and decode CLI invocations.",
    paramSchema: [
      {
        name: "spec",
        label: "Argument Spec (JSON)",
        type: "textarea",
        placeholder:
          '[{"flags": ["-n", "--name"], "type": "str", "required": true}]',
        required: true,
        description:
          "JSON array of argument definitions with flags, type, required",
      },
    ],
    examples: [
      {
        label: "Parse name + verbose flag",
        input: "--name Alice --verbose",
        params: {
          spec: '[{"flags":["-n","--name"],"type":"str"},{"flags":["-v","--verbose"],"action":"store_true"}]',
        },
        output: '{"name": "Alice", "verbose": true}',
      },
    ],
  },
  {
    name: "configparser",
    category: "utilities",
    runtime: "python",
    description: "Parse .ini / .cfg configuration files",
    longDescription:
      "configparser reads Windows .ini-style config files into structured sections and key/value pairs. Supports interpolation and defaults.",
    paramSchema: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["parse", "to-json", "get-section", "list-sections"],
        required: true,
        description: "Operation to apply",
      },
      {
        name: "section",
        label: "Section",
        type: "text",
        placeholder: "database",
        required: false,
        description: "Section name for get-section",
      },
    ],
    examples: [
      {
        label: "Parse INI to JSON",
        input:
          "[database]\nhost = localhost\nport = 5432\nname = mydb\n\n[cache]\nbackend = redis\nttl = 300",
        params: { operation: "to-json" },
        output:
          '{"database": {"host": "localhost", "port": "5432", "name": "mydb"}, "cache": {"backend": "redis", "ttl": "300"}}',
      },
    ],
  },
  {
    name: "dateutil",
    category: "utilities",
    runtime: "python",
    description: "Parse date/time strings (flexible formats)",
    longDescription:
      "python-dateutil's parser.parse() handles virtually any date/time string format automatically, with timezone and fuzzy matching.",
    paramSchema: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["parse", "to-iso", "to-unix", "diff"],
        required: true,
        description: "Date operation",
      },
      {
        name: "timezone",
        label: "Target Timezone",
        type: "text",
        placeholder: "UTC",
        required: false,
        description: "IANA timezone name for conversion",
      },
    ],
    examples: [
      {
        label: "Parse mixed date formats",
        input: "Jan 5, 2024\n2024-03-15T10:30:00Z\nMarch 22nd 2024",
        params: { operation: "to-iso" },
        output:
          "2024-01-05T00:00:00\n2024-03-15T10:30:00+00:00\n2024-03-22T00:00:00",
      },
    ],
  },
  {
    name: "csv",
    category: "utilities",
    runtime: "python",
    description: "Python built-in CSV parsing",
    longDescription:
      "csv.reader and csv.DictReader handle quoting, escaping, and dialects for RFC 4180-compliant CSV files.",
    paramSchema: [
      {
        name: "delimiter",
        label: "Delimiter",
        type: "text",
        placeholder: ",",
        required: false,
        description: "Field delimiter character",
      },
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["parse", "to-json", "to-tsv", "stats"],
        required: true,
        description: "CSV operation",
      },
    ],
    examples: [
      {
        label: "Parse CSV to JSON records",
        input: "name,age,city\nalice,30,NYC\nbob,25,LA",
        params: { operation: "to-json", delimiter: "," },
        output:
          '[{"name": "alice", "age": "30", "city": "NYC"}, {"name": "bob", "age": "25", "city": "LA"}]',
      },
    ],
  },
];

export const TOOL_CATEGORIES = [
  {
    id: "text-manipulation",
    label: "TEXT MANIPULATION",
    runtime: "linux" as const,
  },
  {
    id: "structured-data",
    label: "STRUCTURED DATA",
    runtime: "mixed" as const,
  },
  { id: "web-scraping", label: "WEB SCRAPING", runtime: "python" as const },
  { id: "grammars", label: "GRAMMARS", runtime: "python" as const },
  { id: "utilities", label: "UTILITIES", runtime: "mixed" as const },
] as const;

export function getToolsByCategory(category: string): ToolInfo[] {
  return TOOLS.filter((t) => t.category === category);
}

export function getToolByName(name: string): ToolInfo | undefined {
  return TOOLS.find((t) => t.name === name);
}
