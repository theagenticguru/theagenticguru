import re
from pathlib import Path
from html import escape
from textwrap import indent

from mkdocs.exceptions import PluginError


INTERVIEW_PATTERN = re.compile(
    r"^([ \t]*)\{\{[ \t]*interview:"
    r"[ \t]*(QL-\d+)[ \t]*\}\}[ \t]*$",
    re.MULTILINE,
)


def on_page_markdown(markdown, page, config, files):

    if not page.file.src_uri.startswith("learn/"):
        return markdown

    def render_question(match):

        indentation = match.group(1)
        question_id = match.group(2)

        question_path = (
            Path(config.docs_dir)
            / "interview"
            / "questions"
            / f"{question_id}.md"
        )

        if not question_path.is_file():
            raise PluginError(
                f"Interview question not found: {question_id}"
                f" in {page.file.src_uri}"
            )

        content = question_path.read_text(
            encoding="utf-8"
        )

        sections = re.search(
            r"^## Question[ \t]*\n"
            r"(.*?)"
            r"^## Answer[ \t]*\n"
            r"(.*)\Z",
            content,
            re.MULTILINE | re.DOTALL,
        )

        if not sections:
            raise PluginError(
                f"Invalid interview question format: {question_id}"
            )

        question_lines = [
            line.strip()
            for line in sections.group(1).splitlines()
            if line.strip()
            and not line.strip().startswith(
                ("Topic:", "Favorite:")
            )
        ]

        question = escape(" ".join(question_lines))
        answer = sections.group(2).strip()

        if not question or not answer:
            raise PluginError(
                f"Missing question or answer: {question_id}"
            )

        heading = (
            f'{indentation}??? question article-interview '
            f'"{question_id} — {question}"'
        )

        return (
            heading
            + "\n\n"
            + indent(answer, indentation + "    ")
            + "\n"
        )

    return INTERVIEW_PATTERN.sub(
        render_question,
        markdown,
    )