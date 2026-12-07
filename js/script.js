

// Academic Module Data


const moduleData = {

    1: [
        "Software Development Fundamentals",
        "Operating Systems",
        "Critical Skills Development",
        "Database Fundamentals",
        "Computer Architecture",
        "Social Media Analysis",
        "Visual Design and User Experience",
        "Discrete Mathematics",

    ],

    2: [
        "Advanced Database",
        "IT Automation",
        "Software Quality Assurance",
        "Networking Fundamentals",
        "Client Side Web Development",
        "Data Admin Analysis",
        "IT Service Management",
        "Discrete Mathematics 2"
    ],

    3: [
        "Big Data Technologies",
        "Data Analysis",
        "Advanced Routing and Switching",
        "Serverside Web Development",
        "Operating Systems"
    ],

    4: [
        "Enterprise Performance Architecture",
        "Data Visualisation",
        "Ethics and IT Governance",
        "Systems Operations and Development",
        "Private Cloud Architecture",
        "Final Year Project"
    ]

};



// Display Academic Modules


function displayModules(year) {

    const modules = moduleData[year];

    const moduleContainer =
        document.getElementById("module-list");

    const summaryContainer =
        document.getElementById("module-summary");

    // Clear previous modules
    moduleContainer.innerHTML = "";

    // Display selected year and module count
    summaryContainer.innerHTML = `
        <div class="d-flex justify-content-between
                    align-items-center flex-wrap gap-2">

            <span class="module-summary-title">
                Year ${year} Modules
            </span>

            <span class="module-count">
                ${modules.length} modules
                ${year == 4 ? " | In progress" : ""}
            </span>

        </div>
    `;

    // Generate module cards
    modules.forEach(module => {

        moduleContainer.innerHTML += `

            <div class="col-md-6">

                <div class="module-card">

                    <i class="bi bi-book"
                       aria-hidden="true"></i>

                    <span>${module}</span>

                </div>

            </div>

        `;

    });

}



// Academic Year Selection


const yearButtons =
    document.querySelectorAll(".year-btn");

yearButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Reset all year buttons
        yearButtons.forEach(btn => {

            btn.classList.remove("btn-primary");
            btn.classList.add("btn-outline-primary");
            btn.setAttribute("aria-pressed", "false");

        });

        // Highlight selected year
        this.classList.remove("btn-outline-primary");
        this.classList.add("btn-primary");
        this.setAttribute("aria-pressed", "true");

        // Retrieve selected year
        const selectedYear = this.dataset.year;

        // Display corresponding modules
        displayModules(selectedYear);

    });

});

// Display Year 1 on page load
displayModules(1);



// Academic Project Data
const projectData = [

    {
        title: "Manual vs IaC Cloud Deployment",
        year: "Final Year Project",
        category: "Cloud",
        icon: "bi-cloud",
        description:
            "An experimental comparison of manual AWS " +
            "infrastructure provisioning and Terraform-based " +
            "automation, evaluating deployment time and " +
            "operator effort.",
        technologies: ["AWS", "Terraform", "Nginx"]
    },

    {
        title: "Luas Tracker",
        year: "Year 2 Project",
        category: "Development",
        icon: "bi-train-front",
        description:
            "A group project integrating transport data " +
            "through MQTT, a Supabase database and a " +
            "dynamic website.",
        technologies: ["MQTT", "Supabase", "Python"]
    },

    {
        title: "Virtualisation Security Lab",
        year: "Academic Project",
        category: "Infrastructure",
        icon: "bi-shield-check",
        description:
            "Implementation of virtual network environments " +
            "to investigate network isolation, connectivity " +
            "and firewall configurations.",
        technologies: ["VirtualBox", "Kali Linux", "Ubuntu"]
    },

    {
        title: "Network Storage Comparison",
        year: "Academic Project",
        category: "Infrastructure",
        icon: "bi-device-hdd",
        description:
            "Implementation and evaluation of TrueNAS and " +
            "Rockstor storage environments, including network " +
            "file sharing and storage management.",
        technologies: ["TrueNAS", "Rockstor", "SMB"]
    },

    {
        title: "Server-Side Web Development",
        year: "Academic Project",
        category: "Development",
        icon: "bi-code-slash",
        description:
            "Development of server-side web application " +
            "functionality using Python, FastAPI, Jinja2 " +
            "and structured application routing.",
        technologies: ["Python", "FastAPI", "Jinja2"]
    },

    {
        title: "Fitness Data Visualisation",
        year: "Academic Project",
        category: "Data Analytics",
        icon: "bi-bar-chart",
        description:
            "Design and development of an interactive " +
            "Tableau dashboard exploring resistance training " +
            "volume and exercise-related data.",
        technologies: ["Tableau", "Data Analysis"]
    }

];



// Display and Filter Projects


function displayProjects(category) {

    const projectContainer =
        document.getElementById("project-list");

    const projectCount =
        document.getElementById("project-count");

    // Clear previously displayed projects
    projectContainer.innerHTML = "";

    // Filter projects by category
    const filteredProjects = category === "All"
        ? projectData
        : projectData.filter(
            project => project.category === category
        );

    // Update project count
    projectCount.textContent =
        `Showing ${filteredProjects.length} of ` +
        `${projectData.length} projects`;

    // Generate project cards
    filteredProjects.forEach(project => {

        const technologyBadges = project.technologies
            .map(technology => `
                <span class="badge skill-badge">
                    ${technology}
                </span>
            `)
            .join("");

        projectContainer.innerHTML += `

            <div class="col-md-6 col-lg-4">

                <article class="card project-card">

                    <div class="project-visual">

                        <i class="bi ${project.icon}"
                           aria-hidden="true"></i>

                    </div>

                    <div class="card-body p-4">

                        <p class="project-year">
                            ${project.year}
                        </p>

                        <h3 class="project-title">
                            ${project.title}
                        </h3>

                        <p class="project-description">
                            ${project.description}
                        </p>

                        <div class="project-technologies">

                            ${technologyBadges}

                        </div>

                    </div>

                </article>

            </div>

        `;

    });

}


// =================================
// Project Filter Buttons
// =================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Reset all filter buttons
        filterButtons.forEach(btn => {

            btn.classList.remove("btn-primary");
            btn.classList.add("btn-outline-primary");
            btn.setAttribute("aria-pressed", "false");

        });

        // Highlight selected filter
        this.classList.remove("btn-outline-primary");
        this.classList.add("btn-primary");
        this.setAttribute("aria-pressed", "true");

        // Retrieve selected category
        const selectedCategory = this.dataset.category;

        // Display matching projects
        displayProjects(selectedCategory);

    });

});

// Display all projects when the page loads
displayProjects("All");


// Light and Dark Mode


const themeToggle =
    document.getElementById("theme-toggle");

const themeIcon =
    document.getElementById("theme-icon");


// Apply the selected theme
function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-bs-theme",
        theme
    );

    if (theme === "dark") {

        themeIcon.className = "bi bi-sun";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.className = "bi bi-moon-stars";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Retrieve previously saved preference
const savedTheme =
    localStorage.getItem("portfolioTheme");


// Apply saved theme or default to light
applyTheme(
    savedTheme === "dark" ? "dark" : "light"
);


// Detect theme button click
themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute(
            "data-bs-theme"
        );

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    // Update website appearance
    applyTheme(newTheme);

    // Save preference
    localStorage.setItem(
        "portfolioTheme",
        newTheme
    );

});


// =================================
// Refresh Bootstrap Scrollspy
// =================================

function refreshScrollSpy() {

    const scrollSpy =
        bootstrap.ScrollSpy.getInstance(document.body);

    if (scrollSpy) {
        scrollSpy.refresh();
    }

}

window.addEventListener("load", refreshScrollSpy);


// Automatic Mobile Menu Closing


const mobileMenu =
    document.getElementById("navbarNav");

const navigationLinks =
    document.querySelectorAll(
        "#navbarNav a[href^='#']"
    );

navigationLinks.forEach(link => {

    link.addEventListener("click", function () {

        if (mobileMenu.classList.contains("show")) {

            const collapseMenu =
                bootstrap.Collapse.getOrCreateInstance(
                    mobileMenu,
                    { toggle: false }
                );

            collapseMenu.hide();

        }

    });

});

refreshScrollSpy();