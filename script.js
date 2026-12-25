/* =========================================
   STEP 5A: PORTFOLIO CONTENT
========================================= */

// Replace these with your actual GitHub details.
const SITE = "https://abdulmuiz211.github.io/";
const REPOS = "https://github.com/abdulmuiz211/";
const GITHUB_USER = "abdulmuiz211";

const projects = [
    {
        title: "Weather App",
        description: "Search any city for live weather information.",
        tags: ["API"],
        live: SITE + "html-weather-app/",
        github: REPOS + "html-weather-app"
    },
    {
        title: "Quiz App",
        description: "Test your knowledge with interactive quizzes.",
        tags: ["Game"],
        live: "",
        github: ""
    },
    {
        title: "To-Do App",
        description: "Organise your daily tasks and stay productive.",
        tags: ["Productivity"],
        live: "https://html-to-do-app.vercel.app/",
        github: ""
    }
];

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

function closeSplash() {
    document.body.classList.remove("splash-on");

    try {
        sessionStorage.setItem("seenSplash", "yes");
    } catch (error) {
        console.warn("Session storage unavailable:", error);
    }

    if (splash) {
        splash.classList.add("leaving");

        setTimeout(() => {
            splash.remove();
        }, 600);
    }
}

if (splash) {
    let splashSeen = false;

    try {
        splashSeen = sessionStorage.getItem("seenSplash") === "yes";
    } catch (error) {
        console.warn("Session storage unavailable:", error);
    }

    if (splashSeen) {
        document.body.classList.remove("splash-on");
        splash.remove();
    } else {
        setTimeout(closeSplash, 4000);
    }
} else {
    document.body.classList.remove("splash-on");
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

function tagsHtml(tags) {
    return tags
        .map(tag => `<span class="tag">${tag}</span>`)
        .join("");
}

function renderProjects() {
    if (!projectGrid || !loadMore) {
        console.warn("Project HTML elements are missing.");
        return;
    }

    const list = projects.filter(project =>
        activeFilter === "All" ||
        project.tags.includes(activeFilter)
    );

    projectGrid.innerHTML = "";

    list.slice(0, shown).forEach(project => {
        const card = document.createElement("article");

        card.className = "card";

        card.innerHTML = `
            <h3></h3>

            <p></p>

            <div>
                ${tagsHtml(project.tags)}
            </div>

            <div class="card-links">
                ${project.live
                    ? `<a href="${project.live}"
                        target="_blank"
                        rel="noopener noreferrer">
                        Live
                    </a>`
                    : ""}

                ${project.github
                    ? `<a href="${project.github}"
                        target="_blank"
                        rel="noopener noreferrer">
                        GitHub
                    </a>`
                    : ""}
            </div>
        `;

        card.querySelector("h3").textContent =
            project.title;

        card.querySelector("p").textContent =
            project.description;

        projectGrid.appendChild(card);
    });

    const hide = shown >= list.length;

    loadMore.classList.toggle("hidden", hide);
}

if (tabs) {
    tabs.addEventListener("click", event => {
        const button = event.target.closest(".tab");

        if (!button) return;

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

function readingTime(note) {
    const words = note.body
        .join(" ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .length;

    return Math.max(1, Math.ceil(words / 200));
}

function formatDate(iso) {
    const options = {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    };

    return new Date(iso)
        .toLocaleDateString("en-US", options);
}

function metaText(note) {
    const minutes = readingTime(note);

    return formatDate(note.date) +
        " | " +
        minutes +
        " min read";
}

function renderNotes() {
    if (!noteList) {
        console.warn("Publication list is missing.");
        return;
    }

    noteList.innerHTML = "";

    notes.forEach((note, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <button class="note-btn"
                data-index="${index}">

                <span class="note-title"></span>

                <span class="note-meta"></span>

            </button>
        `;

        li.querySelector(".note-title").textContent =
            note.title;

        li.querySelector(".note-meta").textContent =
            metaText(note);

        noteList.appendChild(li);
    });
}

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

function closeNote() {
    if (!reader) return;

    reader.classList.add("hidden");

    document.body.classList.remove("reading");
}

if (noteList) {
    noteList.addEventListener("click", event => {
        const button = event.target.closest(".note-btn");

        if (!button) return;

        openNote(Number(button.dataset.index));
    });
}

if (closeReader) {
    closeReader.addEventListener("click", closeNote);
}

if (reader) {
    reader.addEventListener("click", event => {
        if (event.target === reader) {
            closeNote();
        }
    });
}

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

async function loadRepos() {
    if (!repoList || !repoMsg) {
        console.warn("GitHub section elements are missing.");
        return;
    }

    const url =
        "https://api.github.com/users/" +
        GITHUB_USER +
        "/repos?sort=updated&per_page=5";

    repoList.innerHTML = "";

    repoMsg.textContent = "Loading...";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                "GitHub " + response.status
            );
        }

        const repos = await response.json();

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

            date.textContent =
                formatDate(repo.updated_at);

            li.append(link, date);

            repoList.appendChild(li);
        });

    } catch (error) {
        console.error("GitHub error:", error);

        repoMsg.textContent =
            "Could not reach GitHub.";
    }
}


/* =========================================
   STEP 5F: FOOTER YEAR AND STARTUP
========================================= */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
} else {
    console.warn("Footer year element is missing.");
}

renderProjects();

renderNotes();

loadRepos();