// Edit this list to update your projects.
// current: true puts a project in "Currently working on".
const projects = [
    { name: "OVERDRIVE", status: "Released", tools: ["Godot"],
      text: "A 3D spinning-top battle game made for a game jam. Pick a top, launch it into the arena, and knock your rival out before you run out of spin." },
    { name: "GameStats", status: "In Development", tools: ["HTML", "CSS", "JavaScript"],
      text: "A match tracker for organizing wins, losses, ranks and performance. Manual match entry works, and more is being built." },
    { name: "This Portfolio", status: "In Development", tools: ["HTML", "CSS", "JavaScript"], current: true,
      text: "My personal website, where I share who I am and what I'm working on." },
    { name: "Sentinel Lockdown", status: "In Development", tools: ["Python", "Ursina"],
      text: "A containment-horror game, currently a local prototype. The plan is multiplayer, with Civilian and Guard roles assigned randomly and an unlockable Entity role." },
    { name: "Outland", status: "Concept", tools: [],
      text: "An off-roading and exploration game concept centered around vehicles and exploring different environments." },
    { name: "WildAtlas", status: "Concept", tools: [],
      text: "A wildlife exploration concept where players discover animals and environments inspired by the real world, and learn about the animals they meet." },
    { name: "Earth Restoration", status: "Concept", tools: [],
      text: "A Roblox game I'm planning to build, about restoring damaged environments by planting seeds." },
    { name: "Untitled Project", status: "Concept", tools: [],
      text: "A game about a secret organization. The name is still a work in progress." }
];

const privateProjects = [
    { name: "Spearmace", text: "A private Minecraft mod focused on spear and mace gameplay mechanics." },
    { name: "Three Kings", text: "A private Minecraft project built around the game's three dimensions." }
];

const find = id => document.getElementById(id);
const tagList = tools => tools.map(tool => `<li>${tool}</li>`).join("");
const details = find("details");

function openDetails(project) {
    find("details-title").textContent = project.name;
    find("details-status").textContent = project.status;
    find("details-text").textContent = project.text;
    find("details-tools").innerHTML = tagList(project.tools);
    details.showModal();
}

projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card clickable";
    card.innerHTML = `
        <div class="project-top">
            <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="project-status">${project.status}</span>
        </div>
        <h3><button type="button" class="card-button">${project.name}</button></h3>
        <p>${project.text}</p>
        <ul class="tags">${tagList(project.tools)}</ul>`;
    card.querySelector("button").addEventListener("click", () => openDetails(project));
    find("project-list").appendChild(card);

    if (project.current) {
        find("current-list").innerHTML += `
            <div class="learning-item">
                <h3>${project.name}</h3>
                <p>${project.text}</p>
            </div>`;
    }
});

privateProjects.forEach(project => {
    find("private-list").innerHTML += `
        <article class="project-card private-card">
            <div class="project-top">
                <span class="project-status">Private</span>
            </div>
            <h3>${project.name}</h3>
            <p>${project.text}</p>
        </article>`;
});

// Close the popup when the dark area around it is clicked
details.addEventListener("click", event => {
    if (event.target === details) details.close();
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}