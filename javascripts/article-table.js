(() => {

    let activeMenu = null;

    function closeMenu(restoreFocus = false) {
        if (!activeMenu) return;

        const { menu, trigger } = activeMenu;

        menu.remove();
        trigger.setAttribute("aria-expanded", "false");
        activeMenu = null;

        if (restoreFocus) trigger.focus();
    }

    document.addEventListener("pointerdown", event => {
        if (
            activeMenu &&
            !activeMenu.menu.contains(event.target) &&
            !activeMenu.trigger.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu(true);
        }
    });

    window.addEventListener("resize", () => closeMenu());

    window.addEventListener("scroll", event => {
        if (
            activeMenu &&
            !activeMenu.menu.contains(event.target)
        ) {
            closeMenu();
        }
    }, true);


    function initializeArticleTables() {

        document.querySelectorAll("[data-article-table]")
            .forEach(section => {

                if (section.dataset.articleTableReady) return;

                const tbody = section.querySelector("tbody");
                const search = section.querySelector("[data-table-search]");
                const searchControls = section.querySelector("[data-search-controls]");
                const resultCount = section.querySelector("[data-table-result-count]");
                const emptyState = section.querySelector("[data-table-empty]");
                const filterBar = section.querySelector("[data-active-filters]");

                if (!tbody || !search) return;

                section.dataset.articleTableReady = "true";
                searchControls.hidden = false;

                const rows = Array.from(
                    tbody.querySelectorAll("[data-article-row]")
                );

                const headers = Array.from(
                    section.querySelectorAll("[data-sort-key]")
                );

                const filters = new Map();

                const difficultyOrder = {
                    beginner: 1,
                    intermediate: 2,
                    advanced: 3
                };

                const filterLabels = {
                    topic: "Topic",
                    difficulty: "Difficulty",
                    year: "Published"
                };

                let sortKey = "date";
                let sortDirection = -1;


                // Compare article metadata

                function compareRows(a, b) {

                    const first = a.dataset[sortKey] || "";
                    const second = b.dataset[sortKey] || "";

                    if (sortKey === "difficulty") {

                        const firstRank =
                            difficultyOrder[first.toLowerCase()] ?? 99;

                        const secondRank =
                            difficultyOrder[second.toLowerCase()] ?? 99;

                        return (firstRank - secondRank) * sortDirection;
                    }

                    return first.localeCompare(second, undefined, {
                        numeric: true,
                        sensitivity: "base"
                    }) * sortDirection;
                }


                // Render active filter chips

                function renderFilterChips() {

                    filterBar.replaceChildren();
                    filterBar.hidden = filters.size === 0;

                    filters.forEach((values, key) => {

                        values.forEach(value => {

                            const chip = document.createElement("button");

                            chip.type = "button";
                            chip.className = "article-filter-chip";

                            chip.textContent =
                                `${filterLabels[key]}: ${value || "Unspecified"} ×`;

                            chip.addEventListener("click", () => {

                                values.delete(value);

                                if (!values.size) {
                                    filters.delete(key);
                                }

                                updateTable();
                            });

                            filterBar.appendChild(chip);
                        });
                    });

                    if (filters.size) {

                        const clear = document.createElement("button");

                        clear.type = "button";
                        clear.className = "article-clear-filters";
                        clear.textContent = "Clear all";

                        clear.addEventListener("click", () => {
                            filters.clear();
                            updateTable();
                        });

                        filterBar.appendChild(clear);
                    }
                }


                // Update table results

                function updateTable() {

                    const query = search.value.toLowerCase().trim();

                    let visibleCount = 0;

                    rows.sort(compareRows);

                    rows.forEach(row => {

                        const searchableText = [
                            row.dataset.title,
                            row.dataset.description,
                            row.dataset.topic,
                            row.dataset.difficulty,
                            row.dataset.date
                        ].join(" ").toLowerCase();

                        const matchesSearch =
                            searchableText.includes(query);

                        const matchesFilters =
                            Array.from(filters).every(([key, values]) =>
                                values.has(row.dataset[key] || "")
                            );

                        const visible = matchesSearch && matchesFilters;

                        row.hidden = !visible;

                        if (visible) visibleCount++;

                        tbody.appendChild(row);
                    });

                    resultCount.textContent =
                        `Showing ${visibleCount} of ${rows.length} articles`;

                    emptyState.hidden = visibleCount !== 0;

                    headers.forEach(header => {

                        const trigger = header.querySelector("button");

                        const isFiltered =
                            filters.has(header.dataset.filterKey);

                        trigger.classList.toggle(
                            "is-filtered",
                            isFiltered
                        );

                        if (header.dataset.sortKey === sortKey) {

                            header.setAttribute(
                                "aria-sort",
                                sortDirection === 1
                                    ? "ascending"
                                    : "descending"
                            );

                        } else {

                            header.removeAttribute("aria-sort");
                        }
                    });

                    renderFilterChips();
                }


                // Create dropdown menu

                function openColumnMenu(header, trigger, label) {

                    if (activeMenu?.trigger === trigger) {
                        closeMenu(true);
                        return;
                    }

                    closeMenu();

                    const key = header.dataset.sortKey;
                    const filterKey = header.dataset.filterKey;

                    const menu = document.createElement("div");

                    menu.className = "article-column-menu";
                    menu.setAttribute("role", "dialog");
                    menu.setAttribute("aria-label", `${label} options`);

                    function addHeading(text) {

                        const heading = document.createElement("div");

                        heading.className = "article-menu-heading";
                        heading.textContent = text;

                        menu.appendChild(heading);
                    }

                    function addSortOption(text, direction) {

                        const button = document.createElement("button");

                        button.type = "button";
                        button.className = "article-menu-option";
                        button.textContent = text;

                        const selected =
                            sortKey === key &&
                            sortDirection === direction;

                        button.setAttribute("aria-pressed", selected);

                        if (selected) {
                            button.classList.add("selected");
                            button.textContent += " ✓";
                        }

                        button.addEventListener("click", () => {

                            sortKey = key;
                            sortDirection = direction;

                            closeMenu(true);
                            updateTable();
                        });

                        menu.appendChild(button);
                    }

                    addHeading("Sort");

                    addSortOption(
                        key === "date" ? "Oldest first" : "Ascending",
                        1
                    );

                    addSortOption(
                        key === "date" ? "Newest first" : "Descending",
                        -1
                    );


                    // Multi-select filtering

                    if (filterKey) {

                        addHeading(`Filter by ${label.toLowerCase()}`);

                        const counts = new Map();

                        rows.forEach(row => {

                            const value = row.dataset[filterKey] || "";

                            counts.set(
                                value,
                                (counts.get(value) || 0) + 1
                            );
                        });

                        const values = Array.from(counts.keys()).sort();

                        values.forEach(value => {

                            const option = document.createElement("label");

                            option.className = "article-menu-filter-option";

                            const checkbox = document.createElement("input");

                            checkbox.type = "checkbox";

                            checkbox.checked =
                                filters.get(filterKey)?.has(value) || false;

                            const name = document.createElement("span");

                            name.textContent = value || "Unspecified";

                            const count = document.createElement("span");

                            count.className = "article-filter-count";
                            count.textContent = counts.get(value);

                            option.append(checkbox, name, count);

                            checkbox.addEventListener("change", () => {

                                const selected =
                                    filters.get(filterKey) || new Set();

                                if (checkbox.checked) {

                                    selected.add(value);

                                } else {

                                    selected.delete(value);
                                }

                                if (selected.size) {

                                    filters.set(filterKey, selected);

                                } else {

                                    filters.delete(filterKey);
                                }

                                updateTable();
                            });

                            menu.appendChild(option);

                        });

                        const clear = document.createElement("button");

                        clear.type = "button";
                        clear.className = "article-menu-clear";
                        clear.textContent = "Clear filter";

                        clear.addEventListener("click", () => {

                            filters.delete(filterKey);

                            menu.querySelectorAll("input").forEach(input => {
                                input.checked = false;
                            });

                            updateTable();
                        });

                        menu.appendChild(clear);
                    }


                    // Floating menu outside the scrolling table

                    document.body.appendChild(menu);

                    const rect = trigger.getBoundingClientRect();

                    const left = Math.max(
                        8,
                        Math.min(
                            rect.left,
                            window.innerWidth - menu.offsetWidth - 8
                        )
                    );

                    const below = rect.bottom + 6;

                    const top =
                        below + menu.offsetHeight <= window.innerHeight
                            ? below
                            : Math.max(8, rect.top - menu.offsetHeight - 6);

                    menu.style.left = `${left}px`;
                    menu.style.top = `${top}px`;

                    trigger.setAttribute("aria-expanded", "true");

                    activeMenu = { menu, trigger };

                    menu.querySelector("button")?.focus();
                }


                // Initialize column dropdowns

                headers.forEach(header => {

                    const label = header.textContent.trim();

                    const trigger = document.createElement("button");

                    trigger.type = "button";
                    trigger.className = "article-sort-button";
                    trigger.textContent = label;

                    trigger.setAttribute("aria-haspopup", "dialog");
                    trigger.setAttribute("aria-expanded", "false");
                    trigger.setAttribute("aria-label", `${label} options`);

                    const arrow = document.createElement("span");

                    arrow.className = "article-sort-indicator";
                    arrow.textContent = "⌄";
                    arrow.setAttribute("aria-hidden", "true");

                    trigger.appendChild(arrow);

                    header.replaceChildren(trigger);

                    trigger.addEventListener("click", () => {

                        openColumnMenu(header, trigger, label);
                    });

                });

                search.addEventListener("input", updateTable);

                updateTable();

            });
    }


    // Support Material instant navigation

    if (typeof document$ !== "undefined") {

        document$.subscribe(() => {

            closeMenu();
            initializeArticleTables();
        });

    } else if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeArticleTables
        );

    } else {

        initializeArticleTables();
    }

})();