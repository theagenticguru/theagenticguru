/**
 * Synchronizes the article table of contents
 * with the currently selected learning tab.
 */

(function () {
    function updateArticleTOC() {
        const article = document.querySelector(".md-content__inner");
        const toc = document.querySelector(".md-sidebar--secondary");

        if (!article || !toc) return;

        const tabSets = article.querySelectorAll(".tabbed-set");

        if (!tabSets.length) return;

        const links = toc.querySelectorAll(
            '.md-nav__link[href^="#"]'
        );

        links.forEach((link) => {
            const id = decodeURIComponent(
                link.getAttribute("href").substring(1)
            );

            const heading = document.getElementById(id);
            const item = link.closest(".md-nav__item");

            if (!heading || !item) return;

            let block = heading.closest(".tabbed-block");
            let visible = true;

            while (block) {
                const tabSet = block.closest(".tabbed-set");

                if (!tabSet) break;

                const inputs = Array.from(
                    tabSet.querySelectorAll(
                        ':scope > input[type="radio"]'
                    )
                );

                const blocks = Array.from(
                    tabSet.querySelectorAll(
                        ":scope > .tabbed-content > .tabbed-block"
                    )
                );

                const activeIndex = inputs.findIndex(
                    (input) => input.checked
                );

                if (
                    activeIndex !== -1 &&
                    blocks.includes(block) &&
                    blocks[activeIndex] !== block
                ) {
                    visible = false;
                    break;
                }

                block = tabSet.parentElement.closest(".tabbed-block");
            }

            item.style.display = visible ? "" : "none";
        });
    }

    document.addEventListener("change", (event) => {
        if (event.target.matches('.tabbed-set input[type="radio"]')) {
            requestAnimationFrame(updateArticleTOC);
        }
    });

    if (typeof document$ !== "undefined") {
        document$.subscribe(updateArticleTOC);
    } else {
        document.addEventListener(
            "DOMContentLoaded",
            updateArticleTOC
        );
    }
})();