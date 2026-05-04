import Types "../types/parse";
import ParseLib "../lib/parse";
import Time "mo:core/Time";

mixin (toolRegistry : [Types.ToolInfo]) {
  let RATE_LIMIT_PER_MINUTE : Nat = 60;
  var sessions : [(Text, Types.SessionRecord)] = [];

  /// Execute a single parse request
  public shared func parse(
    req : Types.ParseRequest,
    sessionId : Text,
  ) : async Types.ParseResponse {
    let now = Time.now();
    switch (ParseLib.recordCall(sessionId, sessions, RATE_LIMIT_PER_MINUTE, now)) {
      case (#rateLimited) {
        let rl = ParseLib.getRateLimitInfo(sessionId, sessions, RATE_LIMIT_PER_MINUTE, now);
        {
          result = {
            status = #rateLimited;
            output = null;
            errorMessage = ?"Rate limit exceeded. Please wait before making more requests.";
            durationMs = 0;
          };
          rateLimit = rl;
        };
      };
      case (#ok(updatedSessions)) {
        sessions := updatedSessions;
        let result = ParseLib.executeParse(req, toolRegistry);
        let rl = ParseLib.getRateLimitInfo(sessionId, sessions, RATE_LIMIT_PER_MINUTE, now);
        { result; rateLimit = rl };
      };
    };
  };

  /// Execute a sequential chain of parse steps
  public shared func parseChain(
    steps : [Types.ChainStep],
    sessionId : Text,
  ) : async Types.ChainResponse {
    let now = Time.now();
    switch (ParseLib.recordCall(sessionId, sessions, RATE_LIMIT_PER_MINUTE, now)) {
      case (#rateLimited) {
        let rl = ParseLib.getRateLimitInfo(sessionId, sessions, RATE_LIMIT_PER_MINUTE, now);
        {
          results = [];
          rateLimit = rl;
        };
      };
      case (#ok(updatedSessions)) {
        sessions := updatedSessions;
        let results = ParseLib.executeChain(steps, toolRegistry);
        let rl = ParseLib.getRateLimitInfo(sessionId, sessions, RATE_LIMIT_PER_MINUTE, now);
        { results; rateLimit = rl };
      };
    };
  };

  /// Return the full tool registry with metadata for all 27 tools
  public query func getTools() : async [Types.ToolInfo] {
    toolRegistry;
  };

  /// Return detailed info for a single tool by name
  public query func getTool(name : Text) : async ?Types.ToolInfo {
    ParseLib.findTool(name, toolRegistry);
  };
};
