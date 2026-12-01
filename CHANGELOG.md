# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v0.1.6] - 2026-12-01

### Added

- Surfaced **batch categorization errors** directly in the popup status area when a run finishes or is cancelled with failures.

### Fixed

- Fixed **OpenCode Go** requests by sending a stable `x-opencode-session` header per client instance across single, batch, and model-listing calls.
- Switched **OpenCode** endpoints to OpenAI-compatible inference URLs and filtered out non-chat models so all selectable Go models work reliably.

### Changed

- Optimized search result rendering and SVG icon creation in the popup.
- Moved the `changelog-generator` skill to `.agents/skills/`.

## [v0.1.5] - 2026-12-01

### Fixed

- Fixed Anthropic response parsing so text blocks are extracted properly when preceded by `thinking` blocks in both single and batch categorization.

### Changed

- Streamlined `AnthropicClient` message requests into a shared helper.
- Updated the `--starshelf-muted` overlay color variable for consistent readability across light and dark themes.

## [v0.1.4] - 2026-09-29

### Changed

- Shared list matching, chat completions, the abortable job runner, and list assignment so each path has one implementation.
- Consolidated agent documentation and removed `CLAUDE.md`.

### Fixed

- Fixed popup search results and other links so they open in a new browser tab instead of navigating the popup away.
- Fixed repository storage so undefined optional fields are omitted, which previously caused `chrome.storage` writes to fail.
- Fixed full sync so repositories are flushed in pages, partial progress is kept on failure, and existing `starredAt` dates are preserved.
- Fixed category regeneration so it uses the stored repository record instead of re-deriving metadata from the page.
- Fixed the sync button so messaging failures are shown in the popup instead of failing silently.

## [v0.1.3] - 2026-08-04

### Added

- Added a **line-clamp style** for checkbox labels in the popup, improving layout consistency on longer star names.

### Fixed

- Fixed **star click detection** on the new GitHub UI so starred repositories behave reliably in the overlay.

### Changed

- Updated documentation and release assets with the latest README improvements.

## [v0.1.2] - 2026-06-17

### Added

- **Search** functionality to filter and find starred repositories by name, description, or language directly in the popup
- **Tabbed popup** interface separating categorize, search, and settings into dedicated tabs for easier navigation
- **List category sync** to push local category assignments back to GitHub star lists, keeping both in sync

### Fixed

- Corrected **key assignment logic** in extension configuration

## [v0.1.1] - 2026-06-06

### Added

- **Firefox** extension support with dedicated build (`build:firefox`), zip (`zip:firefox`), and dev scripts, plus browser-specific settings including a `gecko` manifest key
- Separate **Firefox dev profile** directory for persistent development sessions

### Changed

- CI release workflow simplified to a **single job** that builds and packages both Chrome and Firefox extensions together
- Removed unused **`activeTab`** permission; only `storage` is required

## [v0.1.0] - 2026-06-03

### Added

- **Batch categorization** to classify all starred repositories in a single operation, with session-backed progress tracking in the popup
- **GraphQL dispatcher** test utility for mocking GraphQL API responses

### Changed

- Batch status storage moved from local to **session** storage for better isolation
- Batch categorize UI relocated to a dedicated section in the popup
- Fetch mock utilities refactored for reuse across test suites

### Fixed

- Concurrency and update delay throttling in **GitHub lists** operations for more reliable bulk updates

## [v0.0.4] - 2026-06-02

### Added

- **Regenerate categories** button in the popup to re-categorize already-assigned starred repositories without clearing existing assignments

### Changed

- Codebase refactored for maintainability: extracted **provider client factory**, **error handling wrapper**, **URL parsing utility**, and **category assignment logic** into dedicated modules
- Removed deprecated `categorizeRepository`, `readmeExcerpt`, and `readEnvSettings` functions

## [v0.0.3] - 2026-05-29

### Fixed

- **Chrome Webstore** key now set correctly in extension configuration

## [v0.0.2] - 2026-05-29

### Added

- **Emoji and formatting** options in popup settings: toggle emoji prefixes, category-prefix format (`Category: Name`), and auto-format mode that detects existing list naming conventions
- Auto-detection of emoji usage and colon-separated category prefixes in existing star lists to match formatting style
- Prompt-level formatting hints passed to all AI providers (**Anthropic**, **OpenAI**, **OpenCode**) based on user preferences
- Checkbox styling and disabled-state visuals in the popup

### Changed

- Flash messages now use background-filled styling for better visibility
- Storage schema extended with `enableEmojis`, `enableCategoryPrefix`, and `autoFormat` settings (defaults: `false`, `false`, `true`)

## [v0.0.1] - 2026-05-29

### Added

- AI-powered star categorization with **Anthropic** (Claude), **OpenAI** (GPT), and **OpenCode** providers
- Browser extension popup for quick access to categorized stars
- GitHub star repository management (star and unstar directly from the extension overlay)
- GitHub lists integration with token-based authentication
- Configurable settings for list privacy and AI provider model selection
- Persistent dev profile support via environment variables
- Logger utility for consistent debug and error logging
- Unit tests for categorization engine and GitHub API interactions
- Bug report and feature request issue templates
- Screenshots and brand assets for Chrome Web Store listing
- Changelog generator skill documentation

### Changed

- Project renamed to **Starshelf** with updated branding and assets
- Source file structure reorganized for clarity and maintainability
- Code formatting standardized across all TypeScript, CSS, and HTML files
- Settings page streamlined by removing save buttons and debounce logic
- Removed standalone options page and associated styles in favor of popup-based settings

### Fixed

- Anthropic provider now sends the required `anthropic-dangerous-direct-browser-access` header
- Clean category function properly integrated across all AI providers
