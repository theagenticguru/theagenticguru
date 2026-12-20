# Contributing to Agentic Guru

We welcome corrections, clearer explanations, tested Python examples, and
improvements to the learning experience. If a lesson is confusing, include
the page link and the step where you got stuck.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md). For sensitive
security concerns, follow the [security policy](SECURITY.md).

## Work locally

Fork the repository, clone your fork, and create a branch for your change.
Install [uv](https://docs.astral.sh/uv/) and use the Python 3.12 version
pinned in [.python-version](.python-version). From the repository root, run

```sh
uv sync --locked
uv run mkdocs serve
```

Open the local URL printed by MkDocs. Check the affected pages, follow
their links, and run any examples you changed. Stop the preview with Ctrl+C,
then validate the site with `uv run mkdocs build --strict`.

## Choose where to edit

- Write lessons in [docs/](docs/). MkDocs regenerates `site/` on each build.
- Update [navigation](docs/.nav.yml) when adding a section.
- Keep template changes in [overrides/](overrides/) and styles in
  [docs/stylesheets/](docs/stylesheets/). Reuse theme colours and register
  new stylesheets under `extra_css` in [mkdocs.yml](mkdocs.yml).
- Put reusable Python examples in [src/python_master/](src/python_master/)
  and their tests in `tests/`.

### Interview questions

Search the [question index](docs/interview/questions/index.md) for duplicates.
Improve the existing answer when a question is already covered. For a new
question, copy the [template](templates/question.md) into the same directory
as the index and assign the next sequential `QL-NNN.md` filename. Keep
existing IDs stable. Navigation includes these files automatically.

Keep the index link, question, topic, favourite, status, and recall aligned
with the answer. Preserve the table wrapper and HTML lists in recall cells.
Mark exercises complete only when you have evidence of completion.

## Submit a pull request

Open a focused pull request against `main`. Explain what changed, why it
helps readers, and how you checked it. Include screenshots for visual changes
and credit sources for material you adapt.

## Licensing your contribution

By submitting a contribution, you agree to license your original code
(including examples in lessons) under [MIT](LICENSE) and your original
educational writing and diagrams under [CC BY 4.0](LICENSE-CONTENT.md).
You retain copyright in your work. For third-party material, identify the
source and license and confirm you have permission to share it.

The project name, logos and visual brand assets are excluded from both
grants. Discuss proposed branding contributions with the maintainer before
submitting them so the permissions can be documented separately.
