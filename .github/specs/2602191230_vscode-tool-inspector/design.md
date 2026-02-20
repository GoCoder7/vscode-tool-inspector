# Design: VS Code Tool Inspector Extension

## Architecture
The `vscode-tool-inspector` will be a standard VS Code extension. It will leverage the proposed/stable Language Model API to register a tool that Copilot can use.

### Components
1.  **`package.json`**:
    - Defines the extension metadata.
    - Declares the tool contribution point (if required by the API version) or relies on programmatic registration.
    - Sets activation events (e.g., `onLanguageModelTool:get_all_tools` or `onStartupFinished`).
2.  **`src/extension.ts`**:
    - The main entry point.
    - In the `activate` function, it registers the tool using `vscode.lm.registerTool`.
    - Implements the tool's `invoke` method.
3.  **Tool Implementation (`invoke` method)**:
    - Executes `vscode.commands.executeCommand('workbench.mcp.startServer')` to wake up MCP servers.
    - Waits briefly (e.g., 2-3 seconds) for MCP servers to register their tools.
    - Iterates over `vscode.lm.tools`.
    - Maps the `LanguageModelToolInformation` objects into a clean JSON structure.
    - Returns the JSON string as the tool result.

## Data Flow
1.  **Invocation**: AI agent calls `get_all_tools`.
2.  **Wakeup**: Extension triggers MCP server startup.
3.  **Collection**: Extension reads `vscode.lm.tools`.
4.  **Response**: Extension formats the list and returns it to the AI agent.

## Libraries & APIs
-   `vscode` API (specifically `vscode.lm` namespace).
-   TypeScript for compilation.
