// Shared storage utilities
const RepoStorage = {
    get: (callback) => {
        chrome.storage.sync.get({ repos: [] }, callback);
    },

    add: (url, callback) => {
        RepoStorage.get(({ repos }) => {
            repos.push(url);
            chrome.storage.sync.set({ repos }, callback);
        });
    },

    remove: (url, callback) => {
        RepoStorage.get(({ repos }) => {
            const updatedRepos = repos.filter(repo => repo !== url);
            chrome.storage.sync.set({ repos: updatedRepos }, () => {
                callback(updatedRepos);
            });
        });
    }
};
