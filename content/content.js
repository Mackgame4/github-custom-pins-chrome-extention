// Only run on exact GitHub homepage
if (location.pathname === "/" || location.pathname === "") {

    RepoStorage.get(({ repos }) => {
        if (!repos.length) return;

        const container = document.createElement("div");
        container.className = "custom-pins";

        container.innerHTML = `
            <h2>Your Pinned Repositories</h2>
            <ul class="custom-pins-container">
                ${repos.map(url =>
                    `<li class="pinned-repo">
                        <a href="${url}" target="_blank">${url}</a>
                        <button class="unpin-repo btn btn-main" data-url="${url}">Unpin</button>
                    </li>`
                ).join("")}
            </ul>
        `;

        const mainContent = document.querySelector("main") || document.body;
        const target = mainContent.querySelector("#dashboard") || mainContent;
        target.prepend(container);

        // Add click handlers for unpin buttons
        container.querySelectorAll(".unpin-repo").forEach(btn => {
            btn.onclick = () => {
                const urlToRemove = btn.dataset.url;
                RepoStorage.remove(urlToRemove, (updatedRepos) => {
                    // Remove the repo item from DOM
                    btn.closest(".pinned-repo").remove();
                    // If no repos left, remove the entire container
                    if (updatedRepos.length === 0) {
                        container.remove();
                    }
                });
            };
        });
    });

}

// On repository pages, add a "Pin" button
const repoPathMatch = location.pathname.match(/^\/([^\/]+)\/([^\/]+)\/?$/);
if (repoPathMatch) {
    const repoUrl = `https://github.com${location.pathname}`;
    
    // Find the action bar where stars/watch buttons are
    const actionBar = document.querySelector('#repository-container-header #repository-details-container');
    
    if (actionBar) {
        RepoStorage.get(({ repos }) => {
            const isAlreadyPinned = repos.includes(repoUrl);
            
            const pinBtn = document.createElement("button");
            pinBtn.className = "btn btn-sm";
            pinBtn.style.marginLeft = "8px";
            pinBtn.innerText = `${isAlreadyPinned ? "Pinned" : "Pin to Homepage"}`;
            pinBtn.disabled = isAlreadyPinned;
            
            pinBtn.onclick = () => {
                RepoStorage.add(repoUrl, () => {
                    pinBtn.innerText = "Pinned";
                    pinBtn.disabled = true;
                });
            };
            
            // Wrap in li for proper styling if it's a ul
            if (actionBar.tagName === "UL") {
                const li = document.createElement("li");
                li.appendChild(pinBtn);
                actionBar.appendChild(li);
            } else {
                actionBar.appendChild(pinBtn);
            }
        });
    }
}
