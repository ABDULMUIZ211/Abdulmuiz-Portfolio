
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