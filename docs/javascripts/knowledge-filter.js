(function () {

    function initializeKnowledgeFilters() {

        const root = document.querySelector(".knowledge-domain");

        if (!root || root.dataset.filtersReady === "true") {
            return;
        }

        const toolbar = root.querySelector(".knowledge-toolbar");
        const search = root.querySelector("#knowledge-search");
        const section = root.querySelector("#knowledge-section");
        const difficulty = root.querySelector("#knowledge-difficulty");
        const resultCount = root.querySelector(".knowledge-result-count");
        const emptyState = root.querySelector(".knowledge-empty");
        const reset = root.querySelector(".knowledge-reset");

        const groups = [...root.querySelectorAll(".knowledge-group")];
        const rows = [...root.querySelectorAll(".knowledge-concept-row")];

        const statusButtons = [
            ...root.querySelectorAll("[data-status-filter]")
        ];

        if (!toolbar || !search || !section || !difficulty ||
            !resultCount || !emptyState || !reset) {
            return;
        }

        root.dataset.filtersReady = "true";

        let activeStatus = "";
        let previouslyFiltering = false;
        let savedExpandedSections = new Set();


        // Calculate availability counts dynamically

        statusButtons.forEach(button => {

            const status = button.dataset.statusFilter;

            const count = status
                ? rows.filter(row => row.dataset.status === status).length
                : rows.length;

            button.querySelector("[data-status-count]").textContent = count;

        });


        // Apply search and all selected filters

        function applyFilters() {

            const keywords = search.value
                .toLowerCase()
                .trim()
                .split(/\s+/)
                .filter(Boolean);

            const selectedSection = section.value;
            const selectedDifficulty = difficulty.value;

            const filtering = Boolean(
                keywords.length ||
                selectedSection ||
                selectedDifficulty ||
                activeStatus
            );

            let visibleCount = 0;


            // Preserve manually expanded sections

            if (filtering && !previouslyFiltering) {

                savedExpandedSections = new Set(
                    groups
                        .filter(group => group.open)
                        .map(group => group.dataset.section)
                );

            }


            // Filter each section

            groups.forEach(group => {

                const groupRows = group.querySelectorAll(
                    ".knowledge-concept-row"
                );

                let groupCount = 0;

                groupRows.forEach(row => {

                    const searchableText = (
                        row.dataset.search || ""
                    ).toLowerCase();

                    const matchesSearch = keywords.every(
                        keyword => searchableText.includes(keyword)
                    );

                    const matchesSection =
                        !selectedSection ||
                        group.dataset.section === selectedSection;

                    const matchesDifficulty =
                        !selectedDifficulty ||
                        row.dataset.difficulty === selectedDifficulty;

                    const matchesStatus =
                        !activeStatus ||
                        row.dataset.status === activeStatus;

                    const visible =
                        matchesSearch &&
                        matchesSection &&
                        matchesDifficulty &&
                        matchesStatus;

                    row.hidden = !visible;

                    if (visible) {
                        groupCount++;
                        visibleCount++;
                    }

                });


                // Update section visibility and count

                group.hidden = groupCount === 0;

                const countLabel = group.querySelector(
                    ".knowledge-group-count"
                );

                countLabel.textContent =
                    `${groupCount} ${groupCount === 1 ? "concept" : "concepts"}`;


                // Expand matching sections automatically

                if (filtering) {

                    group.open = groupCount > 0;

                } else if (previouslyFiltering) {

                    group.open = savedExpandedSections.has(
                        group.dataset.section
                    );

                }

            });


            // Update total results

            resultCount.textContent =
                `${visibleCount} ${visibleCount === 1 ? "result" : "results"}`;

            emptyState.hidden = visibleCount !== 0;
            reset.hidden = !filtering;

            previouslyFiltering = filtering;

        }


        // Search and dropdown events

        search.addEventListener("input", applyFilters);
        section.addEventListener("change", applyFilters);
        difficulty.addEventListener("change", applyFilters);


        // Availability buttons

        statusButtons.forEach(button => {

            button.addEventListener("click", function () {

                activeStatus = button.dataset.statusFilter;

                statusButtons.forEach(item => {

                    item.setAttribute(
                        "aria-pressed",
                        String(item === button)
                    );

                });

                applyFilters();

            });

        });


        // Reset all filters

        reset.addEventListener("click", function () {

            search.value = "";
            section.value = "";
            difficulty.value = "";
            activeStatus = "";

            statusButtons.forEach(button => {

                button.setAttribute(
                    "aria-pressed",
                    String(button.dataset.statusFilter === "")
                );

            });

            applyFilters();

        });


        // Display controls after initialization

        applyFilters();
        toolbar.hidden = false;

    }


    // Support MkDocs Material navigation

    if (typeof document$ !== "undefined") {

        document$.subscribe(initializeKnowledgeFilters);

    } else if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeKnowledgeFilters
        );

    } else {

        initializeKnowledgeFilters();

    }

})();