import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  console.log("vscode-tool-inspector is now active!");

  const tool = vscode.lm.registerTool("get_all_tools", {
    async invoke(options, token) {
      try {
        // 1. Trigger MCP servers to start (lazy loading workaround)
        try {
          await vscode.commands.executeCommand("workbench.mcp.startServer");
          // Wait a bit for servers to start and register their tools
          await new Promise((resolve) => setTimeout(resolve, 3000));
        } catch (e) {
          console.warn(
            "Failed to execute workbench.mcp.startServer. MCP tools might be missing.",
            e,
          );
        }

        // 2. Retrieve all registered tools
        const allTools = vscode.lm.tools;

        // 3. Format the output
        const formattedTools = allTools.map((t) => ({
          name: t.name,
          description: t.description,
          tags: t.tags,
        }));

        return new vscode.LanguageModelToolResult([
          new vscode.LanguageModelTextPart(
            JSON.stringify(formattedTools, null, 2),
          ),
        ]);
      } catch (error: any) {
        return new vscode.LanguageModelToolResult([
          new vscode.LanguageModelTextPart(
            `Error retrieving tools: ${error.message}`,
          ),
        ]);
      }
    },
    prepareInvocation(options, token) {
      return {
        invocationMessage: "Retrieving all available tools (Built-in & MCP)...",
      };
    },
  });

  context.subscriptions.push(tool);
}

export function deactivate() {}
