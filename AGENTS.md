# Repository Guidelines

## Project Structure & Module Organization
- `docs/`: MkDocs content for the public site; edit these files for documentation updates.
- `specification/`: Protocol specs by version (e.g., `v0_8`, `v0_9`), plus eval and schema tests.
- `renderers/`: Client renderers (Angular, Lit) that consume A2UI messages.
- `samples/`: End-to-end demos (`agent/` for backends, `client/` for web apps).
- `a2a_agents/`: Agent-side examples and Python extensions.
- `tools/`: Dev utilities such as the editor and inspector.

## Build, Test, and Development Commands
- Build the Lit renderer:
  - `cd renderers/lit && npm install && npm run build`
- Run the Lit shell client:
  - `cd samples/client/lit/shell && npm install && npm run dev`
- Run the Angular sample app:
  - `cd samples/client/angular && npm install && npm start -- restaurant`
- Run an agent sample (requires `uv` and Python):
  - `cd samples/agent/adk/restaurant_finder && uv run .`

## Coding Style & Naming Conventions
- TypeScript/Angular/Lit: 2-space indentation; keep formatting consistent with existing files.
- Python: 4-space indentation; follow Google Python Style.
- TypeScript style: follow Google TypeScript Style (via `gts` where configured).
- License headers are required on new source files; mirror existing headers.
- Naming: match local patterns (e.g., `a2ui-` selectors in Angular, `snake_case` in Python).

## Testing Guidelines
- Tests are module-specific; check each module's README before adding or running tests.
- Spec tests: `python3 specification/v0_9/test/run_tests.py` (install deps in `specification/v0_9/test` if needed).
- Python extension tests: `cd a2a_agents/python/a2ui_extension && uv run --with pytest pytest tests/*.py`.

## Commit & Pull Request Guidelines
- Commit messages are short, descriptive subjects; optional scopes are common (e.g., `feat(protocol)!:`).
- Use `!` for breaking changes when applicable; keep subjects focused on one change.
- PRs require the CLA and GitHub review. Follow `.github/PULL_REQUEST_TEMPLATE.md`:
  - Provide a clear description, link issues, and include screenshots when UI changes.
  - Complete the checklist (docs, tests, changelog if applicable).

## Security & Configuration Tips
- Agent demos may call external LLMs; keep API keys in environment variables (e.g., `GEMINI_API_KEY`).
- Treat remote agents as untrusted and rely on the A2UI catalog/renderer sandboxing.
