# TheAgenticGuru

TheAgenticGuru is a free, independent community project for learning Python,
AI engineering and technical interview skills. Arpan Saini maintains the project.

## Getting started

Use Python 3.12 and uv. Run `uv sync --locked` from the repository root,
then `uv run mkdocs serve` to preview the site. See the
[contribution guide](CONTRIBUTING.md) for the review and build workflow.

## Project layout

- [Lessons and interview questions](docs/) provide the website content.
- [Python examples](src/python_master/) hold reusable code.
- [Templates](overrides/) and [stylesheets](docs/stylesheets/) customise MkDocs Material.

## Licensing

| Material | Terms |
| --- | --- |
| Source code, scripts, templates, CSS, JavaScript and embedded code examples | [MIT](LICENSE) |
| Original lessons, articles, interview questions and answers, roadmaps and educational diagrams | [CC BY 4.0](LICENSE-CONTENT.md) |
| TheAgenticGuru name, logos and visual brand assets | Excluded from both grants |

Neither license permits you to imply endorsement or affiliation. See the
[content notice](LICENSE-CONTENT.md) for attribution examples, third-party
materials and permissions granted for earlier versions.

## Python Master learning workflow

- [Question list](docs/interview/questions/index.md) tracks stable QL IDs, favorites and recall summaries.

Use one canonical answer per question. Check for duplicates before assigning a new ID. Chat conventions: `ql` hides recall; `ql | Fav` filters favorites; `ql | Recall` shows recall; `7 | Answer` retrieves the answer; `7 | Recall` retrieves recall; `7 | Fav` marks a favorite; `sync` requests persistence. These are conversational conventions, not executable commands or automatic synchronization.

Migrated answers are consolidated reconstructions, not guaranteed verbatim transcripts. Exercises are not marked complete without evidence.
