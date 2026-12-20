# Agentic Guru

This repository publishes Python and AI engineering lessons with MkDocs Material.

## Local workflow

- Use uv with Python 3.12 (see `.python-version`). Run `uv sync --locked` from the repository root to install dependencies.
- Preview changes with `uv run mkdocs serve`. Run `uv run mkdocs build --strict` after changing pages, navigation, templates, or styles. Check affected links and rendered examples in the preview.
- GitHub Actions deploys on pushes to `main`. Use the local build for validation.

## Site structure

- Edit published content under `docs/`. The `site/` directory contains generated output.
- Manage navigation in `docs/.nav.yml` through awesome-nav. Configure plugins, Markdown extensions, and theme settings in `mkdocs.yml`.
- Keep theme overrides in `overrides/` and styles in `docs/stylesheets/`. Register new stylesheets in `extra_css`.
- Keep book drafts in `book/`, reusable Python examples in `src/python_master/`, and example tests in `tests/`.

## Interview questions

- Use `docs/interview/questions/index.md` as the question list. The README references an older `knowledge/` layout.
- Check for duplicates before assigning the next available sequential ID. Preserve existing IDs and maintain one canonical answer per question.
- Start from `templates/question.md` and follow neighboring `QL-NNN.md` pages. The navigation wildcard includes these files automatically.
- Keep the index link, question, topic, favorite flag, status, and recall aligned with the answer. Preserve the table wrapper and inline HTML lists in recall cells.
- Follow the README's chat conventions for question retrieval and favorites. Only mark exercises complete when there is evidence.
