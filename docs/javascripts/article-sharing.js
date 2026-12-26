(() => {

    const timers = new WeakMap();

    function showStatus(group, message) {

        const status = group.querySelector("[data-share-status]");

        if (!status) return;

        clearTimeout(timers.get(group));

        status.textContent = message;

        timers.set(group, setTimeout(() => {
            status.textContent = "";
        }, 2500));
    }

    document.addEventListener("click", async event => {

        const button = event.target.closest("[data-copy-link]");

        if (!button) return;

        const group = button.closest("[data-article-share]");
        const url = button.dataset.copyLink;

        if (!group || !url) return;

        try {

            await navigator.clipboard.writeText(url);

            showStatus(group, "Link copied!");

        } catch {

            window.prompt("Copy this article link:", url);

        }

    });

})();