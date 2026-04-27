# Hydris Plugin Template

```bash
bun create projectqai/plugin-template my-plugin
cd my-plugin
bun install
bun run dev
```

Scaffolds a TypeScript plugin for [Hydris](https://projectqai.github.io) with formatting, linting, and type checking pre-configured.

## What's included

- `index.ts` — working plugin that connects to the engine and watches entities
- `biome.json` — [Biome](https://biomejs.dev) formatter + linter
- `tsconfig.json` — strict TypeScript
- `.vscode/` — VS Code and Cursor pick up the formatter automatically

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Run plugin with watch mode |
| `bun run build` | Build OCI image |
| `bun run lint` | Lint with Biome |
| `bun run format` | Format with Biome |
| `bun run typecheck` | Type check with tsc |

## Docs

- [Developing Plugins](https://projectqai.github.io/docs/developer/plugins) — tutorial
- [Plugin Reference](https://projectqai.github.io/docs/developer/plugin-reference) — lifecycle, config, filtering, health metrics, attach() API

## License

Apache-2.0
