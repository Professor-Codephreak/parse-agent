import ParseTypes "types/parse";
import ParseApi "mixins/parse-api";
import ParseLib "lib/parse";

actor {
  let toolRegistry : [ParseTypes.ToolInfo] = ParseLib.buildToolRegistry();

  include ParseApi(toolRegistry);
};
