const repoList = document.querySelector("#repo-list");
const listStatus = document.querySelector("#list-status");

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    const fragment = document.createDocumentFragment();
    for (const repository of repositories) {
      const item = document.createElement("li");
      item.className = "repo-card";

      const link = document.createElement("a");
      link.href = repository.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${repository.owner}/${repository.name}`;

      const description = document.createElement("p");
      description.textContent = repository.description;

      item.append(link, description);
      fragment.append(item);
    }

    repoList.replaceChildren(fragment);
    listStatus.textContent = repositories.length
      ? `${repositories.length} repositories`
      : "No repositories have been added yet.";
  } catch (error) {
    console.error("Could not load starred repositories.", error);
    listStatus.textContent = "Could not load repositories. Please try again later.";
  }
}

loadRepositories();
