# Technical Preferences

<!-- project.yaml at the repo root is the machine-readable source of truth for
     engine, specialists, naming, performance, platform, and testing.framework.
     This file is the human-readable LEGACY FALLBACK: agents and skills resolve
     each key from project.yaml first and fall back here only when the
     project.yaml key is absent. /setup-engine dual-writes both.
     Forbidden patterns and allowed libraries are NOT migrated — they live only
     in this file. Populated by /setup-engine; updated as decisions are made. -->

## Engine & Language

- **Engine**: Web (Vite 8.3.4, TypeScript 7.0.2)
- **Language**: TypeScript
- **Rendering**: Canvas 2D
- **Physics**: none

## Input & Platform

<!-- Written by /setup-engine. Read by /ux-design, /ux-review, /test-setup, /team-ui, and /dev-story -->
<!-- to scope interaction specs, test helpers, and implementation to the correct input methods. -->

- **Target Platforms**: Web (desktop and mobile browsers)
- **Input Methods**: Touch, Mouse
- **Primary Input**: Touch / mouse tap
- **Gamepad Support**: None
- **Touch Support**: Full
- **Platform Notes**: Idle tap game ported from a Unity mobile project. No hover-only interactions; tap targets sized for fingers; layout must work in landscape on phones and on desktop.

## Naming Conventions

- **Classes**: PascalCase for classes, types and interfaces (e.g., `GameHook`)
- **Variables**: camelCase for variables and functions (e.g., `newState()`)
- **Signals/Events**: event handlers `on<Event>` (e.g., `onPlantFlower`)
- **Files**: kebab-case (e.g., `rules.ts`)
- **Scenes/Prefabs**: snake_case
- **Constants**: SCREAMING_SNAKE at module level (e.g., `STEP`)

## Performance Budgets

- **Target Framerate**: 60 fps
- **Frame Budget**: 16.6 ms
- **Draw Calls**: n/a for Canvas 2D — keep per-frame `drawImage` calls under ~500
- **Memory Ceiling**: 256 MB (mobile browser)

## Testing

- **Framework**: Vitest (unit, `tests/unit/`) + Playwright (integration, `tests/integration/`)
- **Minimum Coverage**: [TO BE CONFIGURED]
- **Required Tests**: Balance formulas, gameplay systems, networking (if applicable)

## Forbidden Patterns

<!-- Add patterns that should never appear in this project's codebase -->
- [None configured yet — add as architectural decisions are made]

## Allowed Libraries / Addons

<!-- Add approved third-party dependencies here -->
- [None configured yet — add as dependencies are approved]

## Architecture Decisions Log

<!-- Quick reference linking to full ADRs in docs/architecture/ -->
- [No ADRs yet — use /architecture-decision to create one]

## Engine Specialists

<!-- Written by /setup-engine when engine is configured. -->
<!-- Read by /code-review, /architecture-decision, /architecture-review, and team skills -->
<!-- to know which specialist to spawn for engine-specific validation. -->

- **Primary**: lead-programmer (Web has no engine specialist agent)
- **Language/Code Specialist**: lead-programmer
- **Shader Specialist**: lead-programmer
- **UI Specialist**: lead-programmer
- **Additional Specialists**: none
- **Routing Notes**: Engine work and API checks go to lead-programmer against `docs/engine-reference/web/`.

### File Extension Routing

<!-- Skills use this table to select the right specialist per file type. -->
<!-- If a row says [TO BE CONFIGURED], fall back to Primary for that file type. -->

| File Extension / Type | Specialist to Spawn |
|-----------------------|---------------------|
| Game code (primary language) | lead-programmer |
| Shader / material files | [TO BE CONFIGURED] |
| UI / screen files | [TO BE CONFIGURED] |
| Scene / prefab / level files | [TO BE CONFIGURED] |
| Native extension / plugin files | [TO BE CONFIGURED] |
| General architecture review | Primary |
