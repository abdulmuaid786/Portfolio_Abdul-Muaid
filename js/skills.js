// Technical skills matrix + inspector
const SKILLS = [
  { name: "PHP", cat: "Languages", badge: "BACKEND", context: "Core PHP backend modules, CRUD operations, and admin dashboards (Internship & E-Commerce FYP)." },
  { name: "JavaScript", cat: "Languages", badge: "FRONTEND", context: "Dynamic client-side interactivity and responsive UI workflows (E-Commerce FYP & web apps)." },
  { name: "HTML5", cat: "Languages", badge: "MARKUP", context: "Semantic, structured markup for responsive web interfaces and admin panels." },
  { name: "CSS3", cat: "Languages", badge: "STYLING", context: "Responsive styling, layouts, and clean cross-device UI design." },
  { name: "Java", cat: "Languages", badge: "BACKEND", context: "Object-oriented backend logic powering the Spring Boot layer in the E-Commerce FYP." },
  { name: "Spring Boot", cat: "Frameworks", badge: "API / MVC", context: "Backend service functionality and application logic for the E-Commerce Management System (FYP)." },
  { name: "Tailwind CSS", cat: "Frameworks", badge: "UI SYSTEM", context: "Utility-first responsive frontend styling used in the E-Commerce Management System (FYP)." },
  { name: "MySQL", cat: "Database", badge: "RDBMS", context: "Database design, schema integration, and CRUD operations (Internship & E-Commerce FYP)." },
  { name: "Visual Studio Code", cat: "Tools", badge: "EDITOR", context: "Primary lightweight IDE for PHP, JavaScript, HTML/CSS, and Tailwind workflows." },
  { name: "IntelliJ IDEA", cat: "Tools", badge: "JAVA IDE", context: "Development environment for Java and Spring Boot backend modules." },
  { name: "Git", cat: "Tools", badge: "VCS", context: "Source control, versioning, and collaborative codebase tracking." },
  { name: "XAMPP", cat: "Tools", badge: "LOCAL STACK", context: "Local Apache & MySQL server stack for Core PHP development and testing." },
  { name: "phpMyAdmin", cat: "Tools", badge: "DB ADMIN", context: "Browser-based MySQL schema management, queries, and database debugging." },
  { name: "Microsoft Office", cat: "Tools", badge: "DOCS / DATA", context: "Accurate record keeping, documentation, and daily data entry workflows." },
  { name: "POS Support", cat: "Core Skills", badge: "EPOSMATIC", context: "Configuring POS systems, users, products, printers, and live software settings at Eposmatic (2025–Present)." },
  { name: "IT Support", cat: "Core Skills", badge: "TROUBLESHOOT", context: "Diagnosing and resolving technical and software issues swiftly for business users." },
  { name: "Data Entry", cat: "Core Skills", badge: "OPERATIONS", context: "High-accuracy data entry and structured maintenance of business records at Eposmatic." },
  { name: "Customer Support", cat: "Core Skills", badge: "REMOTE", context: "Clear remote customer support and issue resolution with end users." },
  { name: "Problem Solving", cat: "Core Skills", badge: "ANALYTICAL", context: "Debugging backend code, resolving POS incidents, and simplifying complex technical issues." },
  { name: "Teamwork", cat: "Core Skills", badge: "COLLAB", context: "Working smoothly with developers and technical support teams on shared goals." },
  { name: "Team Coordination", cat: "Core Skills", badge: "EXECUTION", context: "Coordinating remotely with Eposmatic technical teams to escalate and close customer issues." }
];

const CAT_META = {
  "Languages": { code: "01", title: "Programming & Web Languages", desc: "Core languages powering frontend interfaces and backend modules." },
  "Frameworks": { code: "02", title: "Frameworks & UI Systems", desc: "Structured application architecture and utility-first styling." },
  "Database": { code: "03", title: "Database Management", desc: "Relational modeling, queries, and persistent CRUD storage." },
  "Tools": { code: "04", title: "Development & Productivity Tools", desc: "IDEs, version control, local server stacks, and office operations." },
  "Core Skills": { code: "05", title: "POS, IT Support & Professional Core", desc: "Live operational strengths exercised daily at Eposmatic." }
};

let activeSkillFilter = "all";
let activeSkillSearch = "";
let selectedSkillName = "Spring Boot";

function updateInspector(skill) {
  if (!skill) return;
  selectedSkillName = skill.name;
  document.getElementById("insp-cat").textContent = `SELECTED // ${skill.cat.toUpperCase()} • ${skill.badge}`;
  document.getElementById("insp-title").textContent = skill.name;
  document.getElementById("insp-detail").textContent = skill.context;
}

function renderSkills() {
  const box = document.getElementById("skills-container");
  const q = activeSkillSearch.trim().toLowerCase();

  const filtered = SKILLS.filter(s => {
    const matchCat = activeSkillFilter === "all" || s.cat === activeSkillFilter;
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q) || s.context.toLowerCase().includes(q) || s.badge.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    box.innerHTML = `<div class="console-card rounded-xl p-8 text-center font-mono text-xs text-[#7c8b85]">No matching skills for "${esc(q)}". Try PHP, Spring Boot, MySQL, POS, or Git.</div>`;
    return;
  }

  const techCats = ["Languages", "Frameworks", "Database", "Tools"];
  const coreCats = ["Core Skills"];

  const renderGroupCard = (cat) => {
    const items = filtered.filter(s => s.cat === cat);
    if (!items.length) return "";
    const meta = CAT_META[cat];
    return `
      <div class="console-card rounded-xl p-5">
        <div class="flex items-start justify-between gap-2 pb-3 mb-3.5 border-b border-white/10">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono text-[10px] text-emerald-400">[${meta.code}]</span>
              <h3 class="text-sm font-semibold text-white">${meta.title}</h3>
            </div>
            <p class="text-[11px] text-[#7c8b85] mt-0.5">${meta.desc}</p>
          </div>
          <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#9aa8a2] shrink-0">${items.length}</span>
        </div>
        <div class="${cat === "Core Skills" ? "grid sm:grid-cols-2 lg:grid-cols-1 gap-2" : "flex flex-wrap gap-2"}">
          ${items.map(s => {
            const isSel = s.name === selectedSkillName;
            if (cat === "Core Skills") {
              return `
                <button type="button" data-skill="${esc(s.name)}" class="skill-chip w-full text-left px-3 py-2.5 rounded-lg border transition flex items-center justify-between gap-3 ${isSel ? "border-emerald-400/60 bg-emerald-400/12 text-white" : "border-white/10 bg-white/[0.025] text-[#d6dfd9] hover:border-emerald-400/40 hover:bg-white/[0.05]"}">
                  <span class="flex items-center gap-2 min-w-0">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0 ${isSel ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-[#607069]"}"></span>
                    <span class="text-xs font-medium truncate">${esc(s.name)}</span>
                  </span>
                  <span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-[#9aa8a2] shrink-0">${esc(s.badge)}</span>
                </button>
              `;
            }
            return `
              <button type="button" data-skill="${esc(s.name)}" class="skill-chip px-3 py-2 rounded-lg border transition flex items-center gap-2 ${isSel ? "border-emerald-400/60 bg-emerald-400/12 text-white shadow-[0_0_16px_rgba(52,211,153,0.14)]" : "border-white/12 bg-white/[0.03] text-[#d6dfd9] hover:border-emerald-400/45 hover:bg-white/[0.06] hover:text-white"}">
                <span class="w-1.5 h-1.5 rounded-full ${isSel ? "bg-emerald-400" : "bg-[#6b7b74]"}"></span>
                <span class="text-xs font-medium">${esc(s.name)}</span>
                <span class="font-mono text-[9px] text-[#7c8b85] border-l border-white/10 pl-2">${esc(s.badge)}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  };

  const techHtml = techCats.map(renderGroupCard).filter(Boolean).join("");
  const coreHtml = coreCats.map(renderGroupCard).filter(Boolean).join("");

  if (activeSkillFilter === "all" && techHtml && coreHtml) {
    box.innerHTML = `
      <div class="grid lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-7 space-y-4">${techHtml}</div>
        <div class="lg:col-span-5 space-y-4">${coreHtml}</div>
      </div>
    `;
  } else {
    box.innerHTML = `<div class="space-y-4">${techHtml}${coreHtml}</div>`;
  }

  box.querySelectorAll(".skill-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const found = SKILLS.find(s => s.name === chip.dataset.skill);
      if (found) {
        updateInspector(found);
        renderSkills();
      }
    });
  });
}

updateInspector(SKILLS.find(s => s.name === selectedSkillName));
renderSkills();

document.querySelectorAll(".skill-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".skill-btn").forEach(b => b.classList.remove("pill-active"));
    btn.classList.add("pill-active");
    activeSkillFilter = btn.dataset.filter;
    renderSkills();
  });
});

document.getElementById("skill-search").addEventListener("input", (e) => {
  activeSkillSearch = e.target.value;
  renderSkills();
});

document.getElementById("insp-ask-ai").addEventListener("click", () => {
  aiDock.classList.remove("hidden");
  aiDock.classList.add("flex");
  runQuery(`Does Abdul know ${selectedSkillName}?`);
});
