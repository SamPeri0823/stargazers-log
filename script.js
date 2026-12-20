const repoList = document.querySelector("#repo-list");
const listStatus = document.querySelector("#list-status");

function isValidRepository(repository) {
  if (typeof repository !== "object" || repository === null || Array.isArray(repository)) {
    return false;
  }

  const hasRequiredText = ["owner", "name", "description"].every(
    (field) => typeof repository[field] === "string" && repository[field].trim() !== ""
  );
  if (!hasRequiredText || typeof repository.url !== "string") {
    return false;
  }

  try {
    return new URL(repository.url).protocol === "https:";
  } catch {
    return false;
  }
}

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
    if (!repositories.every(isValidRepository)) {
      throw new Error("Repository data contains an invalid entry.");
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
    listStatus.textContent = "Could not load repositories. Check the connection and data file, then try again.";
  }
}

loadRepositories();
