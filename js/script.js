const CONTACT_EMAIL = "nivedithabinu2007@gmail.com";
const CERTIFICATIONS = [
    {
        title: "Fundamentals of Deep Learning",
        issuer: "NVIDIA",
        url: "https://learn.nvidia.com/certificates?id=ZWyDrhKgQM2GsA-KBhkkXA#"
    },

    {
        title: "Certificate of Contribution",
        issuer: "Social Summer of Code",
        url: "https://www.linkedin.com/in/niveditha-binu-ab8642344/overlay/Certifications/456553534/treasury/?profileId=ACoAAFY8X6wBFzTFVgfPwkuDKS2oVS1LWdNAjuY"
    },

    {
        title: "Getting Started with Generative AI",
        issuer: "IBM",
        url: "https://www.linkedin.com/in/niveditha-binu-ab8642344/overlay/Certifications/418763818/treasury/?profileId=ACoAAFY8X6wBFzTFVgfPwkuDKS2oVS1LWdNAjuY"
    },

    {
        title: "Technology Software Development Citi Job Simulation",
        issuer: "Citi (Forage)",
        url: "https://www.theforage.com/completion-certificates/8eNRcRqBZM9HLvwGw/2jxESPvorR7fmypXj_8eNRcRqBZM9HLvwGw_69c76449dddc9e6b1c9168a6_1777966523963_completion_certificate.pdf"
    },

    {
        title: "The Complete Python Developer",
        issuer: "Udemy",
        url: "https://www.udemy.com/certificate/UC-8dd29c58-cdca-406b-9b98-fd478071bae2/"
    },

    {
        title: "Introduction to Data Science",
        issuer: "Infosys Springboard",
        url: "https://www.linkedin.com/in/niveditha-binu-ab8642344/overlay/Certifications/338545602/treasury?profileId=ACoAAFY8X6wBFzTFVgfPwkuDKS2oVS1LWdNAjuY"
    },

    {
        title: "Responsive Web Design",
        issuer: "freeCodeCamp",
        url: "https://www.freecodecamp.org/certification/fcc-69d206f6-9eb0-4938-aec2-b3cb99e2d72c/responsive-web-design"
    }
];

const RESUMES = [
    {
        role: "AI/ML & Data Science Resume",
        focus: "PyTorch, XGBoost, QLoRA, RAG, MLflow & Research Projects",
        file: "https://drive.google.com/file/d/1hMYQjNapfVwhygWKbowibG88xt2pwhbr/view?usp=sharing",
        subject: "Resume Request — AI/ML & Data Science Role"
    },

    {
        role: "Software Development Engineer (SDE) Resume",
        focus: "DSA (604+ solved), Systems, Python, Java, C++, React 19, TypeScript, FastAPI, Node.js, REST & Cloud Deployments",
        file: "https://drive.google.com/file/d/1_XJVvvasg3T-8XMCZLGlLEHWwK61CYwU/view?usp=sharing",
        subject: "Resume Request — Software Engineering (SDE) Role"
    },
];

const PROJECTS = [
    {
        id: "aeropulse",
        index: "01",
        featured: true,
        badge: "Flagship · Live",
        badgeVariant: "emerald",
        title: "AeroPulse",
        tagline: "End-to-end predictive maintenance and aircraft health copilot for turbofan engines, combining XGBoost remaining-useful-life (RUL) modeling with a QLoRA fine-tuned Qwen2.5-1.5B assistant.",
        problem: "Unplanned turbine failures cost operators millions and require interpreting noisy multivariate sensor telemetry quickly under strict safety margins.",
        highlights: [
            "XGBoost RUL prediction pipeline served through a production FastAPI backend on Render",
            "QLoRA fine-tuned Qwen2.5-1.5B health copilot for natural-language engine diagnostics",
            "React 19 + Vite 8 dashboard deployed live on Vercel with interactive API documentation"
        ],
        stack: ["Python", "FastAPI", "React 19", "Vite 8", "XGBoost", "QLoRA", "Qwen2.5-1.5B"],
        categories: ["aiml", "fullstack"],
        github: "https://github.com/nivedithabinu/AeroPulse",
        live: "https://aero-pulse-five.vercel.app",
        docs: "https://aeropulse-yqtr.onrender.com/docs"
    },

    {
        id: "proofledger",
        index: "02",
        badge: "Fintech · GenAI",
        badgeVariant: "cyan",
        title: "ProofLedger",
        tagline: "AI-powered PayPal dispute investigation and evidence intelligence platform integrating PayPal Sandbox with Gemini-assisted summaries and audit trails.",
        problem: "Merchants managing chargebacks juggle fragmented evidence records, ambiguous risk signals, and tight dispute response deadlines.",
        highlights: [
            "Rule-based risk signals, evidence completeness checklists, and status workflows (Added → Under Review → Verified)",
            "Gemini-powered investigation assistant generating structured summaries, findings, and next steps",
            "Direct PayPal Sandbox API integration cleanly separated from fictional demo dispute data"
        ],
        stack: ["TypeScript", "Gemini API", "PayPal Sandbox", "Evidence Audit Trail"],
        categories: ["fullstack", "aiml"],
        github: "https://github.com/nivedithabinu/ProofLedger",
        live: ""
    },

    {
        id: "fsnid",
        index: "03",
        badge: "AI Research · Security",
        badgeVariant: "emerald",
        title: "FSNID Network Security",
        tagline: "Research extension of ACM KDD '25 FSNID improving network intrusion detection through generative balancing (TMG-GAN) and VAE-based feature selection.",
        problem: "Real-world network intrusion datasets suffer from severe class imbalance and high-dimensional redundant features that degrade detection latency and recall.",
        highlights: [
            "Builds on Westphal et al. (KDD '25) FSNID and Ding et al. (IEEE TIFS) TMG-GAN generative balancing",
            "Combines variational autoencoder (VAE) feature selection with PyTorch training pipelines",
            "Developed as a Semester 05 B.Tech CSE AI research project at IIIT Vadodara"
        ],
        stack: ["Python", "PyTorch", "VAE", "TMG-GAN", "Jupyter", "Network Security"],
        categories: ["aiml", "systems"],
        github: "https://github.com/nivedithabinu/fsnid-network-security",
        live: ""
    },

    {
        id: "enterprise-compute-optimizer",
        index: "04",
        badge: "ML Pipeline · Full-Stack",
        badgeVariant: "cyan",
        title: "Enterprise Compute Optimizer",
        tagline: "Full-stack machine learning and optimization pipeline using a custom NumPy genetic algorithm to maximize enterprise Mac fleet performance under strict budgets.",
        problem: "Allocating heterogeneous compute hardware across fixed enterprise budgets is a combinatorial optimization problem that static spreadsheets handle poorly.",
        highlights: [
            "Custom evolutionary algorithm (crossover, mutation, tournament selection) written in pure NumPy",
            "MLflow instrumentation logging hyperparameters, utilization efficiency, and optimal fleet JSON artifacts",
            "Accessible web dashboard bridging matrix-based optimization math with interactive budget controls"
        ],
        stack: ["JavaScript", "Python", "NumPy", "Genetic Algorithm", "MLflow"],
        categories: ["aiml", "fullstack"],
        github: "https://github.com/nivedithabinu/enterprise-compute-optimizer",
        live: ""
    },

    {
        id: "smart-home-surveillance",
        index: "05",
        badge: "FPGA · Hardware Systems",
        badgeVariant: "emerald",
        title: "Smart Home Surveillance Controller",
        tagline: "Modular hardware-based smart home security system implemented in Verilog HDL on the Nexys A7 FPGA with a 4-state FSM and real-time alert peripherals.",
        problem: "Embedded intrusion monitoring demands deterministic, low-latency state transitions that operate reliably independent of OS software stacks.",
        highlights: [
            "4-state Finite State Machine (FSM) handling motion and door sensor intrusion escalation",
            "Clock dividers driving 1 Hz alarm blinking and 1 kHz seven-segment display multiplexing",
            "Verified via behavioral simulation in Vivado and deployed onto Nexys A7 FPGA hardware"
        ],
        stack: ["Verilog HDL", "Vivado", "Nexys A7 FPGA", "FSM", "Digital Logic"],
        categories: ["systems"],
        github: "https://github.com/nivedithabinu/Smart-Home-Surveillance-Controller",
        live: ""
    }
];

function renderProjects(filter = "all") {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    const filtered = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.categories.includes(filter));

    grid.innerHTML = filtered.map(project => {
        const badgeClass = project.badgeVariant === "cyan" ? "project-badge project-badge--cyan" : "project-badge";
        const liveLink = project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-link project-link--live">↗ Live Demo</a>` : "";
        const docsLink = project.docs ? `<a href="${project.docs}" target="_blank" rel="noopener noreferrer" class="project-link">API Docs</a>` : "";

        if (project.featured && filter === "all") {
            return `
                <article class="project-card project-card--featured">
                    <div style="display:flex;flex-direction:column;gap:1.15rem;">
                        <div class="project-top">
                            <span class="${badgeClass}">${project.badge}</span>
                            <span class="project-index">${project.index} / 05</span>
                        </div>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-tagline">${project.tagline}</p>
                        <div class="project-tags">
                            ${project.stack.map(t => `<span class="tag">${t}</span>`).join("")}
                        </div>
                        <div class="project-actions">
                            ${liveLink}
                            ${docsLink}
                            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link">GitHub</a>
                            <button type="button" class="project-link project-link--detail" data-project-id="${project.id}">Architecture →</button>
                        </div>
                    </div>
                    <div class="project-meta-panel">
                        <span class="mono-label">ENGINEERING HIGHLIGHTS</span>
                        <ul class="project-highlight-list">
                            ${project.highlights.map(h => `<li>${h}</li>`).join("")}
                        </ul>
                    </div>
                </article>
            `;
        }

        return `
            <article class="project-card">
                <div class="project-top">
                    <span class="${badgeClass}">${project.badge}</span>
                    <span class="project-index">${project.index} / 05</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-tagline">${project.tagline}</p>
                <div class="project-tags">
                    ${project.stack.map(t => `<span class="tag">${t}</span>`).join("")}
                </div>
                <div class="project-actions">
                    ${liveLink}
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link">GitHub</a>
                    <button type="button" class="project-link project-link--detail" data-project-id="${project.id}">Architecture →</button>
                </div>
            </article>
        `;
    }).join("");

    // Bind detail modal triggers
    grid.querySelectorAll("[data-project-id]").forEach(btn => {
        btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
}

function renderCertifications() {
    const grid = document.getElementById("certsGrid");
    if (!grid) return;

    grid.innerHTML = CERTIFICATIONS.map(cert => `
        <a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="cert-card">
            <span class="cert-issuer">${cert.issuer}</span>
            <h4 class="cert-title">${cert.title}</h4>
            <span class="cert-link">Verify on LinkedIn ↗</span>
        </a>
    `).join("");
}

function renderResumes() {
    const list = document.getElementById("resumeList");
    if (!list) return;

    list.innerHTML = RESUMES.map(item => {
        const hasFile = Boolean(item.file);
        const href = hasFile ? item.file : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(item.subject)}&body=${encodeURIComponent("Hi Niveditha,\n\nI'd love to review your latest " + item.role.toLowerCase() + ".\n\nThanks!")}`;
        const label = hasFile ? "Download PDF ↓" : "Request PDF ↗";
        const extra = hasFile ? 'download' : '';

        return `
            <a href="${href}" ${extra} class="resume-item">
                <div>
                    <div class="resume-item-title">${item.role}</div>
                    <div class="resume-item-desc">${item.focus}</div>
                </div>
                <span class="resume-item-cta">${label}</span>
            </a>
        `;
    }).join("");
}

const projectModal = document.getElementById("projectModal");
const resumeModal = document.getElementById("resumeModal");

function openModal(modal) {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function closeAllModals() {
    [projectModal, resumeModal].forEach(modal => {
        if (!modal) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    });
    document.body.classList.remove("modal-open");
}

function openProjectModal(projectId) {
    const project = PROJECTS.find(p => p.id === projectId);
    const content = document.getElementById("projectModalContent");
    if (!project || !content) return;

    const liveBtn = project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live Demo ↗</a>` : "";
    const docsBtn = project.docs ? `<a href="${project.docs}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">API Docs ↗</a>` : "";

    content.innerHTML = `
        <span class="section-kicker">${project.badge} // ${project.index}</span>
        <h3 class="modal-title" id="projectModalTitle">${project.title}</h3>
        <p class="modal-sub">${project.tagline}</p>

        <div class="modal-section">
            <h4>Problem Context</h4>
            <p style="color:var(--ink-secondary);font-size:0.93rem;line-height:1.7;">${project.problem}</p>
        </div>

        <div class="modal-section">
            <h4>Key Engineering Highlights</h4>
            <ul class="project-highlight-list">
                ${project.highlights.map(h => `<li>${h}</li>`).join("")}
            </ul>
        </div>

        <div class="modal-section">
            <h4>Tech Stack</h4>
            <div class="project-tags">
                ${project.stack.map(t => `<span class="tag">${t}</span>`).join("")}
            </div>
        </div>

        <div class="modal-section" style="display:flex;flex-wrap:wrap;gap:0.7rem;">
            ${liveBtn}
            ${docsBtn}
            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Source on GitHub ↗</a>
        </div>
    `;

    openModal(projectModal);
}

let toastTimer;
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.addEventListener("DOMContentLoaded", () => {
    renderProjects("all");
    renderCertifications();
    renderResumes();

    // Filter buttons
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            renderProjects(btn.dataset.filter);
        });
    });

    // Open resumes modal
    document.querySelectorAll("[data-open-resumes]").forEach(btn => {
        btn.addEventListener("click", () => {
            closeMobileMenu();
            openModal(resumeModal);
        });
    });

    // Close modals
    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.addEventListener("click", closeAllModals);
    });

    [projectModal, resumeModal].forEach(modal => {
        modal?.addEventListener("click", e => {
            if (e.target === modal) closeAllModals();
        });
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeAllModals();
            closeMobileMenu();
        }
    });

    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");

    function closeMobileMenu() {
        menuToggle?.classList.remove("open");
        mobileMenu?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
        mobileMenu?.setAttribute("aria-hidden", "true");
    }

    menuToggle?.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    document.querySelectorAll(".mobile-link").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    // Copy email
    const copyBtn = document.getElementById("copyEmailBtn");
    copyBtn?.addEventListener("click", async () => {
        const email = copyBtn.dataset.email || CONTACT_EMAIL;
        try {
            await navigator.clipboard.writeText(email);
            showToast(`Copied ${email} to clipboard`);
        } 
        
        catch {
            showToast(`Email: ${email}`);
        }
    });

    // Navbar scroll state
    const navbar = document.getElementById("navbar");
    const onScroll = () => {
        navbar?.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll reveal + progress bar animation
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");

            entry.target.querySelectorAll?.(".progress-stack").forEach(bar => {
                bar.classList.add("animated");
            });

            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.14 });

    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    // Hero counter animation
    const heroCounters = document.querySelectorAll("[data-count]");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    heroCounters.forEach(el => {
        const target = Number(el.dataset.count || 0);
        if (prefersReduced) {
            el.textContent = String(target);
            return;
        }

        const duration = 1200;
        const start = performance.now();

        function tick(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = String(Math.floor(target * eased));
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = String(target);
        }

        requestAnimationFrame(tick);
    });

    // Active nav scroll spy
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-desktop .nav-link");

    const spyObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        });

    }, { 
        rootMargin: "-40% 0px -55% 0px" 
    });

    sections.forEach(sec => spyObserver.observe(sec));
});