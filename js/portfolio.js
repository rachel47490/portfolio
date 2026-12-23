// Project data: an array of objects, one object per project
const projects = [
  {
    title: "APESCO",
    description: "A website for Arua Public Secondary School.",
    image: "APESCO.jpeg",
    techStack: ["HTML", "CSS"],
    links: { live: "https://rachel47490.github.io/End-of-semester/", code: "https://github.com/rachel47490/End-of-semester" }
  },
  {
    title: "Recipe Sharing Website",
    description: "Users can submit recipes and filter them by cuisine.",
    image: "Recipe.jpeg",
    techStack: ["HTML", "CSS", "JavaScript"],
    links: { live: "https://rachel47490.github.io/culinary-connect/", code: "https://github.com/rachel47490/culinary-connect" }
  },
  {
    title: "Motors",
    description: "Provide expert vehicle service, maintenance, and trusted automotive care for drivers who demand quality.",
    image: "motors.jpeg",
    techStack: ["HTML", "CSS"],
    links: { live: "https://rachel47490.github.io/Rachel-Motors/", code: "https://github.com/rachel47490/Rachel-Motors" }
  }
];

const list = document.getElementById("project-list");
const filters = document.getElementById("filters");

// Draw cards from an array
function renderProjects(items) {
  list.innerHTML = ""; // clear first, or cards duplicate

  if (items.length === 0) {
    list.innerHTML = "<p>No projects match this filter.</p>";
    return;
  }

  items.forEach(p => {
    list.innerHTML += `
      <article class="card">
        <img src="${p.image}" alt="Screenshot of ${p.title}">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <ul class="tags">
          ${p.techStack.map(t => `<li>${t}</li>`).join("")}
        </ul>
        <div class="links">
          <a class="btn-live" href="${p.links.live}" target="_blank" rel="noopener noreferrer"
             aria-label="View live demo of ${p.title}">Live Preview</a>
          <a class="btn-code" href="${p.links.code}" target="_blank" rel="noopener noreferrer"
             aria-label="View ${p.title} source code on GitHub">GitHub</a>
        </div>
      </article>`;
  });
}

// Keep only projects that use the chosen technology
function filterProjects(tag) {
  const result = tag === "All"
    ? projects
    : projects.filter(p => p.techStack.includes(tag));
  renderProjects(result);
}

// Make one button per technology found in the data
const tags = ["All", ...new Set(projects.flatMap(p => p.techStack))];

tags.forEach(tag => {
  const btn = document.createElement("button");
  btn.textContent = tag;
  btn.addEventListener("click", () => {
    document.querySelectorAll("#filters button")
      .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filterProjects(tag);
  });
  filters.appendChild(btn);
});

renderProjects(projects); // show everything at first

btn.type = "button";
btn.setAttribute("aria-pressed", "false");