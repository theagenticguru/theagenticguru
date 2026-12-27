(function () {

    function initializeCareerNavigation() {

        const roots = document.querySelectorAll(
            ".knowledge-domain, .article-learning-navigation"
        );

        const params = new URLSearchParams(
            window.location.search
        );

        const careerPath = params.get("path");

        roots.forEach(root => {

            const contextElements = [
                ...root.querySelectorAll("[data-career-context]")
            ];

            const defaultElements = [
                ...root.querySelectorAll("[data-knowledge-default]")
            ];

            const validContext = Boolean(
                careerPath &&
                contextElements.some(
                    element =>
                        element.dataset.careerContext === careerPath
                )
            );


            // Display matching career navigation

            contextElements.forEach(element => {

                element.hidden = !(
                    validContext &&
                    element.dataset.careerContext === careerPath
                );

            });


            // Preserve default Knowledge navigation

            defaultElements.forEach(element => {

                element.hidden = validContext;

            });


            // Preserve career context in article links

            if (root.classList.contains("knowledge-domain")) {

                const articleLinks = root.querySelectorAll(
                    "a.knowledge-concept-row, a.knowledge-latest-article"
                );

                articleLinks.forEach(link => {

                    const url = new URL(
                        link.href,
                        window.location.href
                    );

                    if (url.origin !== window.location.origin) {
                        return;
                    }

                    if (validContext) {

                        url.searchParams.set("path", careerPath);

                    } else {

                        url.searchParams.delete("path");

                    }

                    link.href = url.href;

                });

            }

        });

    }


    // MkDocs Material navigation support

    if (typeof document$ !== "undefined") {

        document$.subscribe(initializeCareerNavigation);

    } else if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeCareerNavigation
        );

    } else {

        initializeCareerNavigation();

    }

    window.addEventListener(
        "popstate",
        initializeCareerNavigation
    );

})();