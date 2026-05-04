import Common "../types/common";
module {
  /// Category of a parsing tool
  public type ToolCategory = {
    #linux;
    #python;
  };

  /// A single parameter schema entry
  public type ParamSchema = {
    name : Text;
    description : Text;
    required : Bool;
    default : ?Text;
  };

  /// An example demonstrating tool usage
  public type ToolExample = {
    description : Text;
    input : Text;
    params : [(Text, Text)];
    output : Text;
  };

  /// Full metadata for one tool in the registry
  public type ToolInfo = {
    name : Text;
    category : ToolCategory;
    description : Text;
    paramSchema : [ParamSchema];
    examples : [ToolExample];
  };

  /// A single parse call request
  public type ParseRequest = {
    tool : Text;
    input : Text;
    params : [(Text, Text)];
  };

  /// Status of a parse result
  public type ParseStatus = {
    #ok;
    #error;
    #rateLimited;
    #toolNotFound;
    #timeout;
    #invalidParams;
  };

  /// Result of a single parse operation
  public type ParseResult = {
    status : ParseStatus;
    output : ?Text;
    errorMessage : ?Text;
    durationMs : Nat;
  };

  /// One step in a chain request
  public type ChainStep = {
    tool : Text;
    input : Text;
    params : [(Text, Text)];
  };

  /// Result for one step in a chain
  public type ChainStepResult = {
    step : Nat;
    tool : Text;
    status : ParseStatus;
    output : ?Text;
    errorMessage : ?Text;
    durationMs : Nat;
  };

  /// Rate limit info returned with responses
  public type RateLimitInfo = {
    callsThisMinute : Nat;
    limitPerMinute : Nat;
    remaining : Nat;
  };

  /// Wrapped parse response with rate limit metadata
  public type ParseResponse = {
    result : ParseResult;
    rateLimit : RateLimitInfo;
  };

  /// Wrapped chain response with rate limit metadata
  public type ChainResponse = {
    results : [ChainStepResult];
    rateLimit : RateLimitInfo;
  };

  /// Session call tracking record
  public type SessionRecord = {
    sessionId : Common.SessionId;
    callCount : Nat;
    windowStart : Common.Timestamp;
  };
};
