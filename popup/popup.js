const input = document.getElementById("repoInput");
const addBtn = document.getElementById("addBtn");
const listEl = document.getElementById("repoList");

function render(repos) {
    listEl.innerHTML = "";

    repos.forEach((url, i) => {
        const row = document.createElement("div");
        row.className = "repo-item";

        row.innerHTML = `
            <span>${url}</span>
            <button data-i="${i}">X</button>
        `;

        row.querySelector("button").onclick = () => {
            RepoStorage.remove(url, (updatedRepos) => {
                render(updatedRepos);
            });
        };

        listEl.appendChild(row);
    });
}

RepoStorage.get(({ repos }) => {
    render(repos);
});

addBtn.onclick = () => {
    const url = input.value.trim();
    if (!url) return;

    RepoStorage.add(url, () => {
        RepoStorage.get(({ repos }) => {
            render(repos);
            input.value = "";
        });
    });
};
