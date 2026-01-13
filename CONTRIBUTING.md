# Contributing to 3d-force-graph-mcp

Thanks for your interest in contributing!

## Development Setup

```bash
git clone https://github.com/Cordtus/3d-force-graph-mcp.git
cd 3d-force-graph-mcp
npm install
npm run dev  # Watch mode for development
```

## Project Structure

```
src/
├── index.ts           # MCP server, tool definitions, handlers
└── knowledge/
    └── index.ts       # Embedded knowledge base (concepts, API ref, patterns)
```

## Adding New Tools

1. Add tool definition to the `TOOLS` array in `src/index.ts`
2. Add handler case in `handleToolCall()` function
3. Add any supporting data to `src/knowledge/index.ts`

Tool definition structure:
```typescript
{
  name: "tool_name",
  description: `Description with USE WHEN guidance`,
  inputSchema: {
    type: "object",
    properties: { /* params */ },
    required: ["required_param"]
  }
}
```

## Adding Domain Patterns

Edit `DOMAIN_PATTERNS` in `src/knowledge/index.ts`:

```typescript
newDomain: {
  description: "...",
  nodeTypes: { /* type definitions */ },
  linkTypes: { /* type definitions */ },
  recommendedConfig: { /* force/style settings */ }
}
```

## Code Style

- TypeScript strict mode
- Explicit return types on exported functions
- JSDoc comments for complex logic
- Template literals for generated code (not string concatenation)

## Testing Changes

```bash
npm run build
node dist/index.js  # Runs on stdio, use MCP inspector or Claude Desktop
```

## Pull Request Process

1. Fork and create a feature branch
2. Make changes with clear commit messages
3. Ensure `npm run build` succeeds
4. Open PR with description of changes

## Adding Examples

Put example scripts in `examples/` with clear comments showing:
- What the example demonstrates
- Required data format
- Expected output

## Questions?

Open an issue for discussion before large changes.
