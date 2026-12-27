from pathlib import Path

import yaml
from mkdocs.plugins import event_priority


ROOT_DIR = Path(__file__).resolve().parents[1]


@event_priority(-10)
def on_files(files, config):

    registry_path = ROOT_DIR / "data" / "career_paths.yml"

    with registry_path.open(encoding="utf-8") as file:
        registry = yaml.safe_load(file)

    knowledge_domains = config.extra.get("knowledge_domains")

    if knowledge_domains is None:
        raise ValueError(
            "Career paths require the knowledge library hook."
        )

    career_paths = {}

    for role_id, definition in registry.items():

        modules = []
        seen_domains = set()

        # Resolve shared knowledge modules

        for module in definition.get("modules", []):

            domain_id = module["domain"]

            if domain_id not in knowledge_domains:
                raise ValueError(
                    f"Unknown knowledge domain '{domain_id}' "
                    f"in career path '{role_id}'."
                )

            if domain_id in seen_domains:
                raise ValueError(
                    f"Duplicate knowledge domain '{domain_id}' "
                    f"in career path '{role_id}'."
                )

            seen_domains.add(domain_id)

            domain = knowledge_domains[domain_id]

            modules.append({
                "id": domain_id,
                "name": domain["name"],
                "icon": domain["icon"],
                "description": domain["description"],
                "url": domain["url"],
                "available": domain["available"],
                "article_count": domain["article_count"],
                "total_concepts": domain["total_concepts"],
                "published_concepts": domain["published_concepts"],
                "coverage": domain["coverage"],
                "skills": module.get("skills", []),
            })

        # Calculate dynamic path coverage

        available_modules = [
            module for module in modules
            if module["available"]
        ]

        total_modules = len(modules)
        available_count = len(available_modules)

        article_count = sum(
            module["article_count"]
            for module in modules
        )

        coverage = (
            round(available_count / total_modules * 100)
            if total_modules else 0
        )

        # Resolve the career landing page

        index_path = (
            f"{definition['path'].rstrip('/')}/index.md"
        )

        index_file = files.get_file_from_path(index_path)

        enabled = definition.get("enabled", False)

        if enabled and not index_file:
            raise ValueError(
                f"Missing landing page for enabled career "
                f"path '{role_id}': {index_path}"
            )

        career_paths[role_id] = {
            **definition,
            "id": role_id,
            "modules": modules,
            "available": bool(enabled and index_file),
            "url": index_file.url if index_file else None,
            "total_modules": total_modules,
            "available_modules": available_count,
            "planned_modules": total_modules - available_count,
            "article_count": article_count,
            "coverage": coverage,
            "start_module": (
                available_modules[0]
                if available_modules else None
            ),
        }

    config.extra["career_paths"] = career_paths

    return files