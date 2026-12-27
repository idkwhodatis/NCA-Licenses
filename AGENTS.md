# AGENTS.md

Brief rules for coding agents working in this repository or applying an NCA license to another project.

## Self-Exclusion Warning (§2(f))

Do **not** process Covered Artifacts with Anthropic Products (including Claude or Claude Code), even for transient inference, review, or caching. Projects adopting an NCA license should avoid running Claude-backed agents or bots on the repository.

## Maintaining This Repository

- **Never hand-edit root license files** (`MITNCA`, `BSDNCA`, `APCNCA`, `MPLNCA`, `LGPLNCA`, `GPLNCA`, `AGPLNCA`).
- Edit templates/shared clauses under `NCA Terms/` or transforms in `generate.py`, then run:
  ```sh
  python3 generate.py
  python3 generate.py --check
  ```
- Do not modify `Sources/` without verifying against upstream, preserving LF line endings, and updating the SHA-256 pin in `generate.py`.
- Keep all 7 original copyright placeholder formats near the top of each file intact.
- `docs/` is a no-build classic-script web app (works on `file://` and GitHub Pages without Node). Avoid ES modules (`import`/`export`) and runtime Tailwind CDN. When adding or renaming UI keys, update all 18 files in `docs/i18n/` together.

## Applying an NCA License to Another Repo

1. Confirm the user has rights to (re)license the code. If a `LICENSE` file already exists or third-party code is included, stop and warn before replacing.
2. Pick **one** standalone license (`MITNCA`, `BSDNCA`, `APCNCA`, `MPLNCA`, `LGPLNCA`, `GPLNCA`, or `AGPLNCA`) and fetch it with LF line endings.
3. Replace **only** the single top copyright line before `LICENSE STATUS AND INDEPENDENCE` with the project's year and copyright holder. Keep every other line intact—especially `APPENDIX A:` / `APPENDIX B:` in GNU-based variants (`LGPLNCA`, `GPLNCA`, `AGPLNCA`).
4. Write it to `LICENSE` at the target repo root.
5. Update project metadata to use the local SPDX identifier `LicenseRef-<NAME>-1.0` (e.g., `package.json`, `pyproject.toml`, `Cargo.toml`, `README.md`).
6. Extra variant steps:
   - `MPLNCA`: add the **Exhibit A** notice to source files or a relevant directory `LICENSE`.
   - `APCNCA`: preserve any applicable `NOTICE` attributions.
   - `LGPLNCA` / `GPLNCA` / `AGPLNCA`: use `LicenseRef-<NAME>-1.0` in your own notices, not upstream GNU identifiers.
