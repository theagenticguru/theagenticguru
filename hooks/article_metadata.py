from pathlib import Path
from mkdocs.utils import meta
import yaml
from collections import Counter
from datetime import date, datetime, timezone


ROOT_DIR = Path(__file__).resolve().parents[1]


def load_registry(filename):
    path = ROOT_DIR / "data" / filename

    with path.open(encoding="utf-8") as file:
        return yaml.safe_load(file)


def on_config(config):
    config.extra["author_registry"] = load_registry("authors.yml")
    config.extra["topic_registry"] = load_registry("topics.yml")
    config.extra["difficulty_registry"] = load_registry("difficulties.yml")
    config.extra["achievement_registry"] = load_registry("achievements.yml")

    return config


def on_files(files, config):

    for author in config.extra["author_registry"].values():
        profile_file = files.get_file_from_path(author["profile"])

        if profile_file is not None:
            author["profile_url"] = profile_file.url


    author_articles = {
        author_id: []
        for author_id in config.extra["author_registry"]
    }

    for file in files.documentation_pages():
        if not file.src_uri.startswith("learn/"):
            continue

        content = Path(file.abs_src_path).read_text(
            encoding="utf-8"
        )

        _, metadata = meta.get_data(content)

        for author_id in metadata.get("authors", []):

            if author_id not in author_articles:
                continue

            author_articles[author_id].append({
                "title": metadata.get("title", ""),
                "description": metadata.get("description", ""),
                "topic_id": metadata.get("topic_id"),
                "difficulty": metadata.get("difficulty"),
                "date": str(metadata.get("date", "")),
                "url": file.url,
            })

    for articles in author_articles.values():
        articles.sort(
            key=lambda article: article["date"],
            reverse=True
        )

    config.extra["author_articles"] = author_articles

    config.extra["author_analytics"] = {
    author_id: build_author_analytics(
        articles,
        config.extra["achievement_registry"],
    )
    for author_id, articles in author_articles.items()
      }

    return files


def build_author_analytics(articles, achievement_registry):
    today = datetime.now(timezone.utc).date()
    total_articles = len(articles)

    # Topic distribution
    topic_counts = Counter(
        article["topic_id"]
        for article in articles
        if article.get("topic_id")
    )

    topic_distribution = [
        {
            "topic_id": topic_id,
            "count": count,
            "percentage": round(
                count / total_articles * 100
            ) if total_articles else 0,
        }
        for topic_id, count in topic_counts.most_common()
    ]

    # Publication dates
    publication_dates = []

    for article in articles:
        try:
            published = date.fromisoformat(
                str(article.get("date") or "")[:10]
            )
            publication_dates.append(published)
        except ValueError:
            continue

    articles_this_month = sum(
        published.year == today.year
        and published.month == today.month
        and published <= today
        for published in publication_dates
    )

    # Available metrics
    metrics = {
        "published_articles": total_articles,
        "topics_covered": len(topic_counts),
        "articles_this_month": articles_this_month,
    }

    # Achievement progression
    achievements = []

    for achievement_id, definition in achievement_registry.items():
        metric = definition["metric"]
        target = definition["target"]
        actual = metrics[metric]

        if target <= 0:
            raise ValueError(
                f"Invalid achievement target: {achievement_id}"
            )

        achievements.append({
            "id": achievement_id,
            "name": definition["name"],
            "description": definition["description"],
            "icon": definition["icon"],
            "target": target,
            "actual": actual,
            "completed": min(actual, target),
            "remaining": max(target - actual, 0),
            "progress": min(
                round(actual / target * 100), 100
            ),
            "unlocked": actual >= target,
        })

    unlocked = sum(
        achievement["unlocked"]
        for achievement in achievements
    )

    next_achievement = next(
        (
            achievement
            for achievement in achievements
            if not achievement["unlocked"]
        ),
        None,
    )

    return {
        "total_articles": total_articles,
        "topics_covered": len(topic_counts),
        "articles_this_month": articles_this_month,
        "first_published": (
            min(publication_dates).isoformat()
            if publication_dates else None
        ),
        "topic_distribution": topic_distribution,
        "achievements": achievements,
        "achievements_unlocked": unlocked,
        "achievements_total": len(achievements),
        "next_achievement": next_achievement,
    }