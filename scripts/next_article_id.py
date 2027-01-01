from hooks.article_registry import load_article_registry


def get_next_article_id() -> str:
    """Generate the next globally unique article ID."""

    registry = load_article_registry()

    sequences = [
        int(article_id.split("-")[-1])
        for article_id in registry
    ]

    next_sequence = max(sequences, default=0) + 1

    return f"ARTICLE-{next_sequence}"


def main() -> None:
    print(get_next_article_id())


if __name__ == "__main__":
    main()