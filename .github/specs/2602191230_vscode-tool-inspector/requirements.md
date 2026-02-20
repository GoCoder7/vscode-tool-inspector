# Requirements: VS Code Tool Inspector Extension

## User Story
As an AI agent (specifically when using the `manage-agents` skill), I need to programmatically retrieve a list of all currently available tools in the user's VS Code environment—including both built-in Copilot tools (like `runInTerminal`) and external MCP tools—so that I can accurately configure new agents with the correct tool names.

## Acceptance Criteria
1. **Extension Setup**: The project must be a valid VS Code extension written in TypeScript.
2. **Tool Registration**: The extension must register a Language Model Tool (e.g., `get_all_tools`) using the `vscode.lm.registerTool` API.
3. **Tool Functionality**: When the `get_all_tools` tool is invoked by an AI agent, it must:
   - Optionally trigger the start of MCP servers (e.g., via `workbench.mcp.startServer`) to ensure lazy-loaded MCP tools are registered.
   - Read the `vscode.lm.tools` array.
   - Return a structured list of all tools, including their names, descriptions, and tags.
4. **Activation**: The extension should activate when Copilot Chat is used or when the tool is invoked.
