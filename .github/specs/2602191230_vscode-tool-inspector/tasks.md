# Tasks: VS Code Tool Inspector Extension

## Phase 1: Project Initialization
- [ ] **Task 1.1**: Initialize the VS Code extension project structure in `/Volumes/HDD-1T-2021-Mac/Vault/business/project/mine/vscode/vscode-tool-inspector` using `yo code` (or manually setting up `package.json`, `tsconfig.json`, etc.).
- [ ] **Task 1.2**: Configure `package.json` with necessary activation events and engine requirements (ensure it targets a recent VS Code version that supports `vscode.lm`).

## Phase 2: Tool Implementation
- [ ] **Task 2.1**: Implement the `activate` function in `src/extension.ts`.
- [ ] **Task 2.2**: Register the `get_all_tools` tool using `vscode.lm.registerTool`.
- [ ] **Task 2.3**: Implement the logic inside the tool to fetch `vscode.lm.tools` and format the output.
- [ ] **Task 2.4**: Add logic to trigger `workbench.mcp.startServer` before fetching the tools to ensure MCP tools are included.

## Phase 3: Testing & Refinement
- [ ] **Task 3.1**: Compile the extension (`npm run compile`).
- [ ] **Task 3.2**: Test the extension by running it in the Extension Development Host and asking Copilot to use the `get_all_tools` tool.
- [ ] **Task 3.3**: Refine the output format based on testing.
