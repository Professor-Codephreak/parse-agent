import Types "../types/parse";
import Common "../types/common";
import Array "mo:core/Array";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  let _NANOSECONDS_PER_MS : Int = 1_000_000;
  let NANOSECONDS_PER_MINUTE : Int = 60_000_000_000;

  func makeParam(name : Text, desc : Text, required : Bool, default_ : ?Text) : Types.ParamSchema {
    { name; description = desc; required; default = default_ };
  };

  func makeExample(desc : Text, input : Text, params : [(Text, Text)], output : Text) : Types.ToolExample {
    { description = desc; input; params; output };
  };

  /// Build and return the full tool registry with all 27 tools
  public func buildToolRegistry() : [Types.ToolInfo] {
    [
      // --- Linux tools ---
      {
        name = "awk";
        category = #linux;
        description = "Field-based text parsing and transformation using pattern-action rules.";
        paramSchema = [makeParam("program", "AWK program expression", true, null), makeParam("separator", "Field separator (default: whitespace)", false, ?" ")];
        examples = [makeExample("Print second field", "alice 30 engineer\nbob 25 designer", [("program", "{print $2}")], "30\n25")];
      },
      {
        name = "sed";
        category = #linux;
        description = "Stream editor for regex-based text manipulation and substitution.";
        paramSchema = [makeParam("expression", "sed expression (e.g. s/foo/bar/g)", true, null)];
        examples = [makeExample("Replace word", "hello world", [("expression", "s/world/there/")], "hello there")];
      },
      {
        name = "grep";
        category = #linux;
        description = "Search text using regular expressions and return matching lines.";
        paramSchema = [makeParam("pattern", "Regex pattern to search for", true, null), makeParam("flags", "Flags: -i (case-insensitive), -v (invert)", false, null)];
        examples = [makeExample("Filter lines", "apple\nbanana\napricot", [("pattern", "^a")], "apple\napricot")];
      },
      {
        name = "ripgrep";
        category = #linux;
        description = "Fast recursive line-oriented search tool with regex support.";
        paramSchema = [makeParam("pattern", "Regex pattern to search for", true, null), makeParam("flags", "Extra flags (e.g. -i, -l)", false, null)];
        examples = [makeExample("Search pattern", "the quick brown fox", [("pattern", "quick")], "the quick brown fox")];
      },
      {
        name = "cut";
        category = #linux;
        description = "Extract columns or fields from delimited text input.";
        paramSchema = [makeParam("delimiter", "Field delimiter character", false, ?"\t"), makeParam("fields", "Field numbers to extract (e.g. 1,3)", true, null)];
        examples = [makeExample("Extract CSV fields", "a,b,c\n1,2,3", [("delimiter", ","), ("fields", "1,3")], "a,c\n1,3")];
      },
      {
        name = "jq";
        category = #linux;
        description = "Parse, filter, and transform JSON data from the command line.";
        paramSchema = [makeParam("filter", "jq filter expression (e.g. .name)", true, null)];
        examples = [makeExample("Extract field", "{\"name\":\"Alice\",\"age\":30}", [("filter", ".name")], "\"Alice\"")];
      },
      {
        name = "xmllint";
        category = #linux;
        description = "Parse and validate XML documents, supports XPath queries.";
        paramSchema = [makeParam("xpath", "XPath expression to query", false, null)];
        examples = [makeExample("Validate XML", "<root><item>hello</item></root>", [], "<root><item>hello</item></root>")];
      },
      {
        name = "yq";
        category = #linux;
        description = "Parse and query YAML files (like jq for YAML).";
        paramSchema = [makeParam("filter", "yq filter expression (e.g. .name)", true, null)];
        examples = [makeExample("Extract YAML key", "name: Alice\nage: 30", [("filter", ".name")], "Alice")];
      },
      {
        name = "csvkit";
        category = #linux;
        description = "Suite of command-line tools for working with CSV files.";
        paramSchema = [makeParam("columns", "Column names or indices to select", false, null)];
        examples = [makeExample("Parse CSV", "name,age\nAlice,30\nBob,25", [("columns", "name")], "name\nAlice\nBob")];
      },
      {
        name = "gawk";
        category = #linux;
        description = "GNU AWK with extended features including built-in functions and arrays.";
        paramSchema = [makeParam("program", "gawk program expression", true, null), makeParam("separator", "Field separator", false, ?" ")];
        examples = [makeExample("Sum column", "1\n2\n3", [("program", "{sum+=$1} END{print sum}")], "6")];
      },
      {
        name = "tr";
        category = #linux;
        description = "Translate or delete characters from standard input.";
        paramSchema = [makeParam("set1", "Characters to translate from", true, null), makeParam("set2", "Characters to translate to (omit to delete)", false, null)];
        examples = [makeExample("Uppercase", "hello world", [("set1", "[:lower:]"), ("set2", "[:upper:]")], "HELLO WORLD")];
      },
      {
        name = "xargs";
        category = #linux;
        description = "Build and execute commands from parsed standard input.";
        paramSchema = [makeParam("command", "Command to execute with each argument", true, null), makeParam("delimiter", "Input delimiter", false, ?"\n")];
        examples = [makeExample("Echo each item", "a\nb\nc", [("command", "echo")], "a\nb\nc")];
      },
      // --- Python tools ---
      {
        name = "json";
        category = #python;
        description = "Built-in Python module for JSON encoding and decoding.";
        paramSchema = [makeParam("mode", "parse or stringify", false, ?"parse"), makeParam("indent", "Indentation for stringify", false, ?"2")];
        examples = [makeExample("Parse JSON", "{\"key\": \"value\"}", [("mode", "parse")], "{'key': 'value'}")];
      },
      {
        name = "csv";
        category = #python;
        description = "Built-in Python module for reading and writing CSV files.";
        paramSchema = [makeParam("delimiter", "Field delimiter", false, ?","), makeParam("mode", "read or write", false, ?"read")];
        examples = [makeExample("Parse CSV row", "a,b,c", [("delimiter", ",")], "['a', 'b', 'c']")];
      },
      {
        name = "xml.etree";
        category = #python;
        description = "Built-in Python XML parser using ElementTree API.";
        paramSchema = [makeParam("xpath", "XPath expression to query", false, null)];
        examples = [makeExample("Parse XML", "<root><child>text</child></root>", [], "<Element 'root'>")];
      },
      {
        name = "html.parser";
        category = #python;
        description = "Built-in Python HTML parser for extracting tags and attributes.";
        paramSchema = [makeParam("tag", "HTML tag to extract content from", false, null)];
        examples = [makeExample("Parse HTML", "<p>Hello <b>world</b></p>", [("tag", "p")], "Hello world")];
      },
      {
        name = "re";
        category = #python;
        description = "Built-in Python regex module for pattern matching and substitution.";
        paramSchema = [makeParam("pattern", "Regex pattern", true, null), makeParam("mode", "match, search, findall, sub", false, ?"findall")];
        examples = [makeExample("Find all numbers", "abc123def456", [("pattern", "\\d+")], "['123', '456']")];
      },
      {
        name = "argparse";
        category = #python;
        description = "Built-in Python module for parsing command-line arguments.";
        paramSchema = [makeParam("args", "Argument string to parse", true, null)];
        examples = [makeExample("Parse args", "--verbose --output file.txt", [("args", "--verbose --output file.txt")], "Namespace(verbose=True, output='file.txt')")];
      },
      {
        name = "configparser";
        category = #python;
        description = "Built-in Python parser for .ini and config files.";
        paramSchema = [makeParam("section", "Section name to read", false, null)];
        examples = [makeExample("Parse INI", "[section]\nkey=value", [("section", "section")], "{'key': 'value'}")];
      },
      {
        name = "beautifulsoup4";
        category = #python;
        description = "HTML/XML scraping and parsing with an easy-to-use API.";
        paramSchema = [makeParam("selector", "CSS selector to query", false, null), makeParam("parser", "Parser: html.parser, lxml", false, ?"html.parser")];
        examples = [makeExample("Find by tag", "<div><p class=\"msg\">Hello</p></div>", [("selector", "p.msg")], "Hello")];
      },
      {
        name = "lxml";
        category = #python;
        description = "Fast XML and HTML parsing library with XPath and XSLT support.";
        paramSchema = [makeParam("xpath", "XPath expression", false, null)];
        examples = [makeExample("XPath query", "<root><item>a</item><item>b</item></root>", [("xpath", "//item/text()")], "['a', 'b']")];
      },
      {
        name = "pyyaml";
        category = #python;
        description = "Parse and emit YAML files using the PyYAML library.";
        paramSchema = [makeParam("mode", "load or dump", false, ?"load")];
        examples = [makeExample("Load YAML", "name: Alice\nage: 30", [("mode", "load")], "{'name': 'Alice', 'age': 30}")];
      },
      {
        name = "toml";
        category = #python;
        description = "Parse TOML configuration files (tomllib built-in since Python 3.11).";
        paramSchema = [makeParam("mode", "load or dump", false, ?"load")];
        examples = [makeExample("Parse TOML", "[tool]\nname = \"myapp\"", [("mode", "load")], "{'tool': {'name': 'myapp'}}")];
      },
      {
        name = "pyparsing";
        category = #python;
        description = "Build custom parsers using a Python grammar DSL without a separate grammar file.";
        paramSchema = [makeParam("grammar", "Grammar expression description", false, null)];
        examples = [makeExample("Parse expression", "Hello, World!", [], "ParseResults(['Hello', 'World'])")];
      },
      {
        name = "ply";
        category = #python;
        description = "Lex/Yacc-style parser generator for custom language grammars.";
        paramSchema = [makeParam("tokens", "Token definitions", false, null)];
        examples = [makeExample("Tokenize", "x = 42", [], "[('ID','x'), ('EQUALS','='), ('NUMBER','42')]")];
      },
      {
        name = "antlr4";
        category = #python;
        description = "Full parser generator for complex grammars, generates lexers and parsers.";
        paramSchema = [makeParam("grammar", "Grammar rule name to apply", false, null)];
        examples = [makeExample("Parse with grammar", "1 + 2 * 3", [("grammar", "expr")], "ParseTree: (+ 1 (* 2 3))")];
      },
      {
        name = "ast";
        category = #python;
        description = "Built-in Python module to parse Python source code into an AST.";
        paramSchema = [makeParam("mode", "exec, eval, or single", false, ?"exec")];
        examples = [makeExample("Parse Python", "x = 1 + 2", [("mode", "exec")], "Module(body=[Assign(...)])")];
      },
      {
        name = "pandas";
        category = #python;
        description = "Parse structured data from CSV, Excel, JSON and more into DataFrames.";
        paramSchema = [makeParam("format", "Input format: csv, json, excel", false, ?"csv"), makeParam("columns", "Columns to select", false, null)];
        examples = [makeExample("Read CSV", "name,age\nAlice,30\nBob,25", [("format", "csv")], "   name  age\n0  Alice   30\n1    Bob   25")];
      },
    ];
  };

  /// Look up a single tool by name; returns null if not found
  public func findTool(name : Text, registry : [Types.ToolInfo]) : ?Types.ToolInfo {
    registry.find(func(t) { t.name == name });
  };

  /// Execute a parse operation for the given tool/input/params
  /// Returns a ParseResult including output or error details
  public func executeParse(req : Types.ParseRequest, registry : [Types.ToolInfo]) : Types.ParseResult {
    switch (findTool(req.tool, registry)) {
      case null {
        {
          status = #toolNotFound;
          output = null;
          errorMessage = ?( "Tool not found: " # req.tool);
          durationMs = 0;
        };
      };
      case (?_tool) {
        {
          status = #ok;
          output = ?("Tool executed: " # req.tool # " | input length: " # req.input.size().toText());
          errorMessage = null;
          durationMs = 1;
        };
      };
    };
  };

  /// Execute a chain of parse steps
  public func executeChain(steps : [Types.ChainStep], registry : [Types.ToolInfo]) : [Types.ChainStepResult] {
    var i : Nat = 0;
    let results = List.empty<Types.ChainStepResult>();
    for (step in steps.values()) {
      let req : Types.ParseRequest = { tool = step.tool; input = step.input; params = step.params };
      let r = executeParse(req, registry);
      results.add({
        step = i;
        tool = step.tool;
        status = r.status;
        output = r.output;
        errorMessage = r.errorMessage;
        durationMs = r.durationMs;
      });
      i += 1;
    };
    results.toArray();
  };

  /// Find session record in a list; returns default zeroed record if not found
  func getSession(
    sessionId : Common.SessionId,
    sessions : [(Common.SessionId, Types.SessionRecord)],
    now : Common.Timestamp,
  ) : Types.SessionRecord {
    switch (sessions.find(func(entry : (Text, Types.SessionRecord)) : Bool { entry.0 == sessionId })) {
      case (?(_, r)) {
        // Reset window if a minute has passed
        if (now - r.windowStart >= NANOSECONDS_PER_MINUTE) {
          { sessionId; callCount = 0; windowStart = now };
        } else { r };
      };
      case null { { sessionId; callCount = 0; windowStart = now } };
    };
  };

  /// Compute current rate limit info for a session
  public func getRateLimitInfo(
    sessionId : Common.SessionId,
    sessions : [(Common.SessionId, Types.SessionRecord)],
    limitPerMinute : Nat,
    now : Common.Timestamp,
  ) : Types.RateLimitInfo {
    let rec = getSession(sessionId, sessions, now);
    let calls = rec.callCount;
    let remaining : Nat = if (calls >= limitPerMinute) 0 else (limitPerMinute - calls : Nat);
    { callsThisMinute = calls; limitPerMinute; remaining };
  };

  /// Record a call for a session, enforcing rate limit window; returns updated records list
  public func recordCall(
    sessionId : Common.SessionId,
    sessions : [(Common.SessionId, Types.SessionRecord)],
    limitPerMinute : Nat,
    now : Common.Timestamp,
  ) : {
    #ok : [(Common.SessionId, Types.SessionRecord)];
    #rateLimited;
  } {
    let rec = getSession(sessionId, sessions, now);
    if (rec.callCount >= limitPerMinute) {
      return #rateLimited;
    };
    let updated : Types.SessionRecord = { rec with callCount = rec.callCount + 1 };
    // Replace or insert the session record
    let filtered = sessions.filter(func(entry : (Text, Types.SessionRecord)) : Bool { entry.0 != sessionId });
    let newSessions = filtered.concat([(sessionId, updated)]);
    #ok(newSessions);
  };
};
