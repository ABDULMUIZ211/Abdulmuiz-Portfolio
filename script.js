
/* STEP 5A: YOUR CONTENT */

const SITE = "https://abdulmuiz211.github.io/";
const REPOS = "https://github.com/abdulmuiz211/";
const GITHUB_USER = "abdulmuiz211";

const projects = [
    {
        title: "Weather App",
        description: "Search any city for live weather.",
        tags: ["API"],
        live: SITE + "html-weather-app/",
        github: REPOS + "html-weather-app"
    },

    {
        title: "Quiz App",
        description: "Test your knowledge with interactive quizzes.",
        tags: ["Game"],
        live: "YOUR_QUIZ_LIVE_LINK",
        github: "YOUR_QUIZ_GITHUB_LINK"
    },

    {
        title: "To-Do App",
        description: "Organise your daily tasks and stay productive.",
        tags: ["Productivity"],
        live: "YOUR_TODO_LIVE_LINK",
        github: "YOUR_TODO_GITHUB_LINK"
    }
];

const notes = [
    {
        title: "How localStorage works",
        date: "2026-11-14",
        body: [
            "localStorage allows websites to save information in your browser.",
            "I used it in my To-Do App to keep tasks available after refreshing."
        ]
    },

    {
        title: "My journey into web development",
        date: "2026-12-20",
        body: [
            "I started learning how to build websites using HTML, CSS and JavaScript.",
            "Building projects helps me understand how these technologies work together."
        ]
    }
];



const splash = document.getElementById("splash");
function closeSplash() {
    document.body.classList.remove("splash-on");

    sessionStorage.setItem("seensplash", "yes");

    splash.classList.add("leaving");

    setTimeout(() => splash.remove(), 600);
}

if (sessionStorage.getItem("seensplash")) {
    document.body.classList.remove("splash-on");
    splash.remove();
} else {
    setTimeout( closeSplash, 1000);
    
    }

    const projeectGrid = document.getElementById("projectGrid");
    
    const tabs = document.getElementById("tabs");
    
    const loadmore = document.getElementById("loadmore");

    const PAGE_SIZE = 2;

    let activefilter = "all";
    let shown = PAGE_SIZE;

    function tagsHtml(tags) {
        return tags
        .map(tag => `<span class="tag">${tag}</span>`)
        .join("");
    }

    function renderProjects() {
        const  list = projects
        .filter(p => activeFilter === "ALL" || p.tags.includes(activeFilter)
    );

    projeectGrid.innerHTML = "";

    list.slice(0, shown).forEach(p => {
        const card = document.createElement("article");
         
        card.className = "card";    

        card.innerHTML = `
        <h3></h3>
        <p></p>

        <div>${tagsHtml(p.tags)}</div>

        <div class="card-links">
                <a href="${p.live}" target="_blank"
                    rel="noopener noreferrer">
                    Live
                </a>

                <a href="${p.github}" target="_blank"
                    rel="noopener noreferrer">
                    GitHub
                </a>
            </div>
        `;

        card.querySelector("h3").textContent = p.title;
        card.querySelector("p").textContent = p.description;

        projectGrid.appendChild(card);
    });

    const hide = shown >= list.length;

    loadMore.classList.toggle("hidden", hide);
}

tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");

    if (!btn) return;

    activeFilter = btn.dataset.filter;
    shown = PAGE_SIZE;

    tabs.querySelectorAll(".tab").forEach(t => {
        t.classList.toggle("active", t === btn);
    });

    renderProjects();
});

loadMore.addEventListener("click", () => {
    shown += PAGE_SIZE;
    renderProjects();
});

renderProjects();

/* STEP 5D: PUBLICATIONS AND READING TIME */

const noteList = document.getElementById("noteList");
const reader = document.getElementById("reader");
const readerTitle = document.getElementById("readerTitle");
const readerMeta = document.getElementById("readerMeta");
const readerBody = document.getElementById("readerBody");
const closeReader = document.getElementById("closeReader");

function readingTime(note) {
    const words = note.body.join(" ").split(/\s+/).length;

    return Math.max(1, Math.ceil(words / 200));
}

function formatDate(iso) {
    const opts = {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    };

    return new Date(iso).toLocaleDateString("en-US", opts);
}

function metaText(n) {
    const mins = readingTime(n) + " min read";

    return formatDate(n.date) + " | " + mins;
}

function renderNotes() {
    notes.forEach((n, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <button class="note-btn" data-index="${index}">
                <span class="note-title"></span>
                <span class="note-meta"></span>
            </button>
        `;

        li.querySelector(".note-title").textContent = n.title;

        const meta = li.querySelector(".note-meta");
        meta.textContent = metaText(n);

        noteList.appendChild(li);
    });
}

function openNote(index) {
    const n = notes[index];

    readerTitle.textContent = n.title;
    readerMeta.textContent = metaText(n);

    readerBody.innerHTML = "";

    n.body.forEach(text => {
        const p = document.createElement("p");

        p.textContent = text;
        readerBody.appendChild(p);
    });

    reader.classList.remove("hidden");
    document.body.classList.add("reading");

    closeReader.focus();
}

function closeNote() {
    reader.classList.add("hidden");
    document.body.classList.remove("reading");
}

noteList.addEventListener("click", (e) => {
    const btn = e.target.closest(".note-btn");

    if (btn) {
        openNote(Number(btn.dataset.index));
    }
});

closeReader.addEventListener("click", closeNote);

reader.addEventListener("click", (e) => {
    if (e.target === reader) {
        closeNote();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeNote();
    }
});

/* STEP 5E: LATEST FROM GITHUB */

const repoList = document.getElementById("repoList");
const repoMsg = document.getElementById("repoMsg");

async function loadRepos() {
    const url =
        "https://api.github.com/users/" +
        GITHUB_USER +
        "/repos?sort=updated&per_page=5";

    try {
        const res = await fetch(url);

        if (!res.ok) {
            throw new Error("GitHub " + res.status);
        }

        const repos = await res.json();

        if (repos.length === 0) {
            repoMsg.textContent = "No public projects yet.";
            return;
        }

        repoMsg.textContent = "";

        repos.forEach(r => {
            const li = document.createElement("li");
            const link = document.createElement("a");

            link.href = r.html_url;
            link.textContent = r.name;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            const date = document.createElement("span");

            date.className = "meta";
            date.textContent = formatDate(r.updated_at);

            li.append(link, date);
            repoList.appendChild(li);
        });

    } catch (error) {
        repoMsg.textContent = "Could not reach GitHub.";
    }
}

document.getElementById("year").textContent =
  new Date().getFullYear();
renderProjects();
renderNotes();
loadRepos();