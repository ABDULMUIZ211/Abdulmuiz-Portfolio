
/* =========================================
   STEP 5A: PORTFOLIO CONTENT
========================================= */

const SITE = "https://abdulmuiz211.github.io/";
const REPOS = "https://github.com/abdulmuiz211/";
const GITHUB_USER = "abdulmuiz211";


/* PROJECT INFORMATION */

const projects = [
    {
        title: "Weather App",
        description: "Search any city for live weather information.",
        tags: ["API"],
        live:  "https://html-weather-app-rhyne.vercel.app/",
        github: REPOS + "html-weather-app"
    },
    {
         
    title: "Quiz App",
    description: "Test your knowledge with interactive quizzes.",
    tags: ["Game"],
    live: "https://quiz-app-rhyne.vercel.app/",
    github:  ""
},
    {
        title: "To-Do App",
        description: "Organise your daily tasks and stay productive.",
        tags: ["Productivity"],
        live: "https://html-to-do-app.vercel.app/",
        github: ""
    }
];


/* PUBLICATION INFORMATION */

const notes = [
    {
        title: "How localStorage Works",
        date: "2026-11-14",
        body: [
            "localStorage allows websites to save information inside your browser.",
            "I used it in my To-Do App to keep tasks available even after refreshing the page."
        ]
    },
    {
        title: "My Journey Into Web Development",
        date: "2026-12-20",
        body: [
            "I started learning how to build websites using HTML, CSS and JavaScript.",
            "Building projects helps me understand how these technologies work together."
        ]
    }
];


/* =========================================
   STEP 5B: INTRODUCTION SPLASH
========================================= */

const splash = document.getElementById("splash");

const SPLASH_DURATION = 4000;
const SPLASH_EXIT_DURATION = 600;


function closeSplash() {

    document.body.classList.remove("splash-on");

    try {
        sessionStorage.setItem("seenSplash", "yes");
    } catch (error) {
        console.warn("Session storage unavailable.");
    }

    if (!splash) return;

    splash.classList.add("leaving");

    setTimeout(() => {
        splash.remove();
    }, SPLASH_EXIT_DURATION);
}


function startSplash() {

    if (!splash) {
        document.body.classList.remove("splash-on");
        return;
    }

    let splashSeen = false;

    try {
        splashSeen =
            sessionStorage.getItem("seenSplash") === "yes";
    } catch (error) {
        console.warn("Session storage unavailable.");
    }

    if (splashSeen) {
        document.body.classList.remove("splash-on");
        splash.remove();
        return;
    }

    setTimeout(closeSplash, SPLASH_DURATION);
}


/* =========================================
   STEP 5C: PROJECTS AND FILTERS
========================================= */

const projectGrid = document.getElementById("projectGrid");
const tabs = document.getElementById("tabs");
const loadMore = document.getElementById("loadMore");

const PAGE_SIZE = 2;

let activeFilter = "All";
let shown = PAGE_SIZE;


/* CHECK PROJECT LINKS */

function validLink(link) {

    if (!link) return false;

    try {
        const url = new URL(link);

        return url.protocol === "https:" ||
               url.protocol === "http:";

    } catch (error) {
        return false;
    }
}


/* CREATE PROJECT TAGS */

function tagsHtml(tags) {

    return tags
        .map(tag => `<span class="tag">${tag}</span>`)
        .join("");
}


/* CREATE LIVE AND GITHUB BUTTONS */

function createProjectLink(label, url) {

    if (!validLink(url)) {

        const placeholder = document.createElement("span");

        placeholder.className = "meta";

        placeholder.textContent = label + " (Coming soon)";

        return placeholder;
    }

    const link = document.createElement("a");

    link.href = url;

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    link.textContent = label;

    return link;
}


/* CREATE A SINGLE PROJECT CARD */

function createProjectCard(project) {

    const card = document.createElement("article");

    card.className = "card";

    const title = document.createElement("h3");

    title.textContent = project.title;

    const description = document.createElement("p");

    description.textContent = project.description;

    const tags = document.createElement("div");

    tags.innerHTML = tagsHtml(project.tags);

    const links = document.createElement("div");

    links.className = "card-links";

    links.append(
        createProjectLink("Live", project.live),
        createProjectLink("GitHub", project.github)
    );

    card.append(title, description, tags, links);

    return card;
}


/* DISPLAY PROJECTS */

function renderProjects() {

    if (!projectGrid) {
        console.warn("Project grid is missing.");
        return;
    }

    const list = projects.filter(project =>

        activeFilter === "All" ||

        project.tags.includes(activeFilter)

    );

    projectGrid.innerHTML = "";

    list.slice(0, shown).forEach(project => {

        const card = createProjectCard(project);

        projectGrid.appendChild(card);

    });


    /* SHOW OR HIDE LOAD MORE */

    if (loadMore) {

        const allShown = shown >= list.length;

        loadMore.classList.toggle("hidden", allShown);
    }
}


/* PROJECT CATEGORY FILTERS */

if (tabs) {

    tabs.addEventListener("click", event => {

        const button = event.target.closest(".tab");

        if (!button || !tabs.contains(button)) return;

        activeFilter = button.dataset.filter;

        shown = PAGE_SIZE;

        tabs.querySelectorAll(".tab").forEach(tab => {

            tab.classList.toggle(
                "active",
                tab === button
            );

        });

        renderProjects();

    });
}


/* LOAD MORE PROJECTS */

if (loadMore) {

    loadMore.addEventListener("click", () => {

        shown += PAGE_SIZE;

        renderProjects();

    });
}


/* =========================================
   STEP 5D: PUBLICATIONS AND READING TIME
========================================= */

const noteList = document.getElementById("noteList");
const reader = document.getElementById("reader");
const readerTitle = document.getElementById("readerTitle");
const readerMeta = document.getElementById("readerMeta");
const readerBody = document.getElementById("readerBody");
const closeReader = document.getElementById("closeReader");

let lastNoteButton = null;


/* CALCULATE READING TIME */

function readingTime(note) {

    const words = note.body
        .join(" ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .length;

    return Math.max(1, Math.ceil(words / 200));
}


/* FORMAT PUBLICATION DATE */

function formatDate(iso) {

    const date = new Date(iso);

    if (Number.isNaN(date.getTime())) {
        return "Date unavailable";
    }

    const options = {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    };

    return date.toLocaleDateString("en-US", options);
}


/* CREATE PUBLICATION INFORMATION */

function metaText(note) {

    const minutes = readingTime(note);

    return `${formatDate(note.date)} | ${minutes} min read`;
}


/* DISPLAY PUBLICATIONS */

function renderNotes() {

    if (!noteList) {
        console.warn("Publication list is missing.");
        return;
    }

    noteList.innerHTML = "";

    notes.forEach((note, index) => {

        const li = document.createElement("li");

        const button = document.createElement("button");

        button.className = "note-btn";

        button.type = "button";

        button.dataset.index = index;

        const title = document.createElement("span");

        title.className = "note-title";

        title.textContent = note.title;

        const meta = document.createElement("span");

        meta.className = "note-meta";

        meta.textContent = metaText(note);

        button.append(title, meta);

        li.appendChild(button);

        noteList.appendChild(li);

    });
}


/* OPEN PUBLICATION */

function openNote(index) {

    if (
        !reader ||
        !readerTitle ||
        !readerMeta ||
        !readerBody ||
        !closeReader
    ) {
        console.warn("Article reader elements are missing.");
        return;
    }

    const note = notes[index];

    if (!note) return;

    readerTitle.textContent = note.title;

    readerMeta.textContent = metaText(note);

    readerBody.innerHTML = "";

    note.body.forEach(paragraph => {

        const p = document.createElement("p");

        p.textContent = paragraph;

        readerBody.appendChild(p);

    });

    reader.classList.remove("hidden");

    document.body.classList.add("reading");

    closeReader.focus();
}


/* CLOSE PUBLICATION */

function closeNote() {

    if (!reader ||
        reader.classList.contains("hidden")) {
        return;
    }

    reader.classList.add("hidden");

    document.body.classList.remove("reading");

    if (lastNoteButton) {

        lastNoteButton.focus();

        lastNoteButton = null;
    }
}


/* PUBLICATION EVENTS */

if (noteList) {

    noteList.addEventListener("click", event => {

        const button = event.target.closest(".note-btn");

        if (!button) return;

        lastNoteButton = button;

        openNote(Number(button.dataset.index));

    });
}

if (closeReader) {

    closeReader.addEventListener("click", closeNote);

}


/* CLOSE WHEN CLICKING OUTSIDE ARTICLE */

if (reader) {

    reader.addEventListener("click", event => {

        if (event.target === reader) {
            closeNote();
        }

    });
}


/* CLOSE WITH ESCAPE KEY */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeNote();
    }

});


/* =========================================
   STEP 5E: LATEST FROM GITHUB
========================================= */

const repoList = document.getElementById("repoList");
const repoMsg = document.getElementById("repoMsg");

const REPO_LIMIT = 5;


/* LOAD LATEST GITHUB REPOSITORIES */

async function loadRepos() {

    if (!repoList || !repoMsg) {
        console.warn("GitHub section elements are missing.");
        return;
    }

    const url =
        "https://api.github.com/users/" +
        GITHUB_USER +
        "/repos?sort=updated&per_page=" +
        REPO_LIMIT;

    repoList.innerHTML = "";

    repoMsg.textContent = "Loading GitHub projects...";

    try {

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("GitHub " + response.status);

        }

        const repos = await response.json();

        if (!Array.isArray(repos)) {

            throw new Error("Invalid GitHub response");

        }

        if (repos.length === 0) {

            repoMsg.textContent =
                "No public projects yet.";

            return;
        }

        repoMsg.textContent = "";

        repos.forEach(repo => {

            const li = document.createElement("li");

            const link = document.createElement("a");

            const date = document.createElement("span");

            link.href = repo.html_url;

            link.textContent = repo.name;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            date.className = "meta";

            date.textContent = formatDate(repo.updated_at);

            li.append(link, date);

            repoList.appendChild(li);

        });

    } catch (error) {

        console.error("GitHub error:", error);

        repoMsg.textContent =
            "Could not load GitHub projects right now.";

    }
}


/* =========================================
   STEP 5F: FOOTER YEAR AND STARTUP
========================================= */

const year = document.getElementById("year");


/* AUTOMATIC COPYRIGHT YEAR */

function updateYear() {

    if (year) {

        year.textContent = new Date().getFullYear();

    } else {

        console.warn("Footer year element is missing.");

    }
}


/* START PORTFOLIO */

function startPortfolio() {

    startSplash();

    renderProjects();

    renderNotes();

    loadRepos();

    updateYear();
}


startPortfolio();


/* =========================
   HAMBURGER MENU
========================= */

const hamburger = document.getElementById("hamburger");

const mainNav = document.getElementById("main-nav");


/* Open and close menu */

hamburger.addEventListener("click", function () {

    hamburger.classList.toggle("active");

    mainNav.classList.toggle("active");

    const isOpen = hamburger.classList.contains("active");

    hamburger.setAttribute("aria-expanded", isOpen);

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});


/* Close menu when clicking a link */

const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        hamburger.classList.remove("active");

        mainNav.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");

        hamburger.setAttribute("aria-label", "Open menu");

    });

});


/* Close menu when pressing Escape */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        hamburger.classList.remove("active");

        mainNav.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");

        hamburger.setAttribute("aria-label", "Open menu");

    }

});