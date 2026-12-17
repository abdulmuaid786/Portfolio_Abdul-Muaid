// AI CV assistant
const aiDock = document.getElementById("ai-dock");
const aiMessages = document.getElementById("ai-messages");
const aiInput = document.getElementById("ai-input");

const VERIFIED_SKILLS = [
  { name: "PHP", group: "Languages", aliases: ["php", "core php"] },
  { name: "JavaScript", group: "Languages", aliases: ["javascript", "js"] },
  { name: "HTML5", group: "Languages", aliases: ["html", "html5"] },
  { name: "CSS3", group: "Languages", aliases: ["css", "css3"] },
  { name: "Java", group: "Languages", aliases: ["java"] },
  { name: "Spring Boot", group: "Frameworks", aliases: ["spring boot", "spring", "springboot"] },
  { name: "Tailwind CSS", group: "Frameworks", aliases: ["tailwind", "tailwindcss", "tailwind css"] },
  { name: "MySQL", group: "Database", aliases: ["mysql", "sql", "database", "db"] },
  { name: "Visual Studio Code", group: "Tools", aliases: ["vs code", "vscode", "visual studio code"] },
  { name: "IntelliJ IDEA", group: "Tools", aliases: ["intellij", "intellij idea"] },
  { name: "Git", group: "Tools", aliases: ["git", "version control", "github"] },
  { name: "XAMPP", group: "Tools", aliases: ["xampp"] },
  { name: "phpMyAdmin", group: "Tools", aliases: ["phpmyadmin"] },
  { name: "Microsoft Office", group: "Tools", aliases: ["microsoft office", "ms office", "office", "excel", "word"] },
  { name: "POS Support", group: "Core Skills", aliases: ["pos", "pos support", "point of sale", "printer"] },
  { name: "IT Support", group: "Core Skills", aliases: ["it support", "troubleshooting", "technical support", "helpdesk"] },
  { name: "Data Entry", group: "Core Skills", aliases: ["data entry", "records"] },
  { name: "Customer Support", group: "Core Skills", aliases: ["customer support", "client support", "remote support"] },
  { name: "Problem Solving", group: "Core Skills", aliases: ["problem solving", "debugging"] },
  { name: "Teamwork", group: "Core Skills", aliases: ["teamwork", "team work", "team player"] },
  { name: "Team Coordination", group: "Core Skills", aliases: ["team coordination", "coordination"] }
];

const UNLISTED_TECH = ["react", "node", "nodejs", "node.js", "express", "mongodb", "mongo", "python", "django", "flask", "angular", "vue", "typescript", "nextjs", "next.js", "postgres", "postgresql", "docker", "aws", "kubernetes", "flutter", "swift", "kotlin", "c++", "c#", "laravel", "wordpress"];

const TOPICS = [
  {
    id: "greeting",
    keys: ["hi", "hello", "hey", "salam", "assalam", "good morning", "good evening", "yo"],
    exactOnly: true,
    answer: () => "Hello! I'm Abdul Muaid's CV & portfolio assistant. Ask me anything about his work at Eposmatic, his Software Developer Internship, E-Commerce Final Year Project, tech stack, education, Figma designs, or how to contact him.",
    actions: [{ label: "Download CV", fn: "cv" }, { label: "WhatsApp", href: "https://wa.me/923335510609", ext: true }]
  },
  {
    id: "summary",
    keys: ["who is", "about abdul", "summary", "profile", "overview", "introduce", "bio", "yourself", "background", "hire", "why should", "strength", "cv summary", "tell me about him", "tell me about abdul"],
    answer: () => "Abdul Muaid is a Computer Science graduate (CUST, 2020–2024) based in Islamabad, Pakistan. He combines full-stack web development (PHP, Java, Spring Boot, MySQL, JavaScript, Tailwind CSS) with live IT & POS software support at Eposmatic (2025–Present). He is focused on building reliable software, solving technical issues, and delivering strong customer support.",
    actions: [{ label: "Download CV (PDF)", fn: "cv" }, { label: "Overview", href: "#hero" }]
  },
  {
    id: "eposmatic",
    keys: ["eposmatic", "current job", "current role", "present", "2025", "specialist", "pos software", "printer", "config", "configure", "data entry", "remote support", "it support"],
    answer: () => "Data Entry & IT Support Specialist — Eposmatic (POS Software Company), 2025 – Present:\n• Provides technical support and troubleshoots POS software issues.\n• Configures POS systems, users, products, printers, and system settings.\n• Performs accurate data entry and maintains business records.\n• Supports customers remotely and coordinates with technical teams.",
    actions: [{ label: "View Experience", href: "#experience" }]
  },
  {
    id: "internship",
    keys: ["intern", "internship", "apr 2024", "aug 2024", "2024", "crud", "admin dashboard", "backend module", "previous job", "past experience"],
    answer: () => "Software Developer Intern (Apr 2024 – Aug 2024):\n• Developed backend modules using Core PHP and MySQL.\n• Built CRUD functionality and responsive admin dashboards.\n• Assisted in testing, debugging, and deployment.",
    actions: [{ label: "View Experience", href: "#experience" }]
  },
  {
    id: "experience_all",
    keys: ["experience", "work history", "career", "jobs", "roles", "worked"],
    answer: () => "Abdul has 2 key roles on his CV:\n1. Data Entry & IT Support Specialist at Eposmatic (2025 – Present) — POS troubleshooting, system/printer configuration, data entry, and remote customer support.\n2. Software Developer Intern (Apr 2024 – Aug 2024) — Core PHP & MySQL backend modules, CRUD, responsive admin dashboards, testing, and deployment.",
    actions: [{ label: "Go to Experience", href: "#experience" }]
  },
  {
    id: "project",
    keys: ["project", "ecommerce", "e-commerce", "fyp", "final year", "role-based", "authentication", "built", "portfolio project"],
    answer: () => "Final Year Project — E-Commerce Management System:\nFull-stack system with secure authentication, role-based access, responsive UI, CRUD operations, MySQL database integration, Core PHP & Spring Boot backend, and an admin dashboard. Abdul contributed to database design, testing, debugging, and deployment.\nStack: PHP, Java, Spring Boot, MySQL, HTML5, CSS3, JavaScript, Tailwind CSS.",
    actions: [{ label: "View Project", href: "#projects" }]
  },
  {
    id: "skills",
    keys: ["skill", "tech stack", "stack", "technology", "technologies", "language", "framework", "tool", "know how", "capable"],
    answer: () => "Verified CV Stack:\n• Languages: PHP, JavaScript, HTML5, CSS3, Java\n• Frameworks: Spring Boot, Tailwind CSS\n• Database: MySQL\n• Tools: VS Code, IntelliJ IDEA, Git, XAMPP, phpMyAdmin, Microsoft Office\n• Core Skills: POS Support, IT Support, Data Entry, Customer Support, Problem Solving, Teamwork, Team Coordination",
    actions: [{ label: "Filter Tech Stack", href: "#skills" }]
  },
  {
    id: "education",
    keys: ["education", "study", "studied", "degree", "university", "college", "cust", "capital university", "punjab group", "imcb", "f-8", "adp", "acs", "ics", "2020", "2018", "2016", "qualification"],
    answer: () => "Education Timeline:\n• Capital University of Science & Technology (CUST) — ADP in Computer Science (2020 – 2024)\n• Punjab Group of Colleges — ACS (2018 – 2020)\n• Islamabad Model College for Boys F-8/4 — ICS (2016 – 2018)",
    actions: [{ label: "View Education", href: "#education" }]
  },
  {
    id: "figma",
    keys: ["figma", "design", "ui", "ux", "prototype", "wireframe", "slot", "mockup"],
    answer: () => "Figma / web design work:\n" + figmaData.map(s => `• ${s.title} — ${s.desc}${s.url ? " (" + s.url + ")" : ""}`).join("\n"),
    actions: [{ label: "Open Figma Designs", href: "#figma" }]
  },
  {
    id: "contact",
    keys: ["contact", "whatsapp", "phone", "number", "call", "email", "mail", "linkedin", "reach", "message", "location", "where", "city", "islamabad", "pakistan", "address", "available"],
    answer: () => "Contact Abdul Muaid (Islamabad, Pakistan):\n• WhatsApp / Phone: +92 333 5510609\n• Email: abdulmuaid786@gmail.com\n• LinkedIn: linkedin.com/in/abdul-muaid-819646392",
    actions: [
      { label: "WhatsApp", href: "https://wa.me/923335510609", ext: true },
      { label: "Email", href: "mailto:abdulmuaid786@gmail.com", ext: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-muaid-819646392", ext: true }
    ]
  },
  {
    id: "cv",
    keys: ["cv", "resume", "download", "pdf", "file"],
    answer: () => "You can download Abdul Muaid's exact original PDF CV (145 KB) directly using the button below or the top-right Download CV button.",
    actions: [{ label: "Download CV (PDF)", fn: "cv" }]
  }
];

function addMsg(role, text, actions = []) {
  const wrap = document.createElement("div");
  wrap.className = role === "user"
    ? "ml-6 px-3 py-2 rounded-lg bg-white/8 border border-white/12 text-white font-mono text-[11px]"
    : "px-3 py-2.5 rounded-lg bg-emerald-500/[0.06] border border-emerald-400/20 text-[#d1ddd7]";

  const p = document.createElement("div");
  p.className = "whitespace-pre-line";
  p.textContent = text;
  wrap.appendChild(p);

  if (actions && actions.length) {
    const row = document.createElement("div");
    row.className = "mt-2 flex flex-wrap gap-1.5";
    actions.forEach(meta => {
      const el = document.createElement(meta.href ? "a" : "button");
      el.className = "inline-flex items-center gap-1 font-mono text-[10px] px-2 py-1 rounded border border-emerald-400/35 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20 transition";
      el.textContent = `[ ${meta.label} ]`;
      if (meta.href) {
        el.href = meta.href;
        if (meta.ext) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
      } else if (meta.fn === "cv") {
        el.type = "button";
        el.addEventListener("click", downloadCV);
      }
      row.appendChild(el);
    });
    wrap.appendChild(row);
  }

  aiMessages.appendChild(wrap);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return wrap;
}

function generateSmartAnswer(raw) {
  const q = raw.toLowerCase().trim();
  const words = q.split(/[^a-z0-9+.#-]+/).filter(Boolean);

  // 1. Check direct skill-verification questions (e.g., "does he know react?", "does he know php?")
  const asksIfKnows = /(know|experience with|use|using|familiar|proficient|good at|does he have|can he)/.test(q);
  if (asksIfKnows) {
    const matchedListed = VERIFIED_SKILLS.filter(s => s.aliases.some(a => q.includes(a)));
    const matchedUnlisted = UNLISTED_TECH.filter(u => words.includes(u) || (u.includes(".") && q.includes(u)));
    if (matchedListed.length > 0 && matchedUnlisted.length === 0) {
      return {
        text: `Yes — Abdul Muaid's CV explicitly lists:\n${matchedListed.map(s => `• ${s.name} (${s.group})`).join("\n")}\n\nHe applied these across his E-Commerce Management System (FYP), Software Developer Internship, and Eposmatic IT/POS support role.`,
        actions: [{ label: "View Tech Stack", href: "#skills" }]
      };
    }
    if (matchedUnlisted.length > 0) {
      const niceList = [...new Set(matchedUnlisted)].join(", ");
      const extra = matchedListed.length ? ` However, his CV does list: ${matchedListed.map(s => s.name).join(", ")}.` : "";
      return {
        text: `${niceList} is not explicitly listed on Abdul Muaid's current CV.${extra}\n\nHis verified technical stack is: PHP, Java, Spring Boot, JavaScript, HTML5, CSS3, Tailwind CSS, and MySQL.`,
        actions: [{ label: "Filter Tech Stack", href: "#skills" }, { label: "Ask on WhatsApp", href: "https://wa.me/923335510609", ext: true }]
      };
    }
  }

  // 2. Score all structured topics (supports multi-topic answers!)
  const scored = [];
  for (const topic of TOPICS) {
    let score = 0;
    for (const k of topic.keys) {
      if (topic.exactOnly) {
        if (words.includes(k) && words.length <= 4) score += 10;
      } else if (k.includes(" ")) {
        if (q.includes(k)) score += 6;
      } else if (words.includes(k)) {
        score += 4;
      } else if (q.includes(k) && k.length >= 4) {
        score += 2;
      }
    }
    if (score > 0) scored.push({ topic, score });
  }
  scored.sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    // Check if query matches any unlisted tech directly
    const uHit = UNLISTED_TECH.filter(u => words.includes(u) || (u.includes(".") && q.includes(u)));
    if (uHit.length > 0) {
      return {
        text: `${[...new Set(uHit)].join(", ")} isn't listed on Abdul's CV. His verified stack includes PHP, Java, Spring Boot, JavaScript, HTML5, CSS3, Tailwind CSS, and MySQL.`,
        actions: [{ label: "Filter Tech Stack", href: "#skills" }]
      };
    }
    // Check if query mentions a specific verified skill standalone (e.g., "mysql" or "xampp")
    const sHit = VERIFIED_SKILLS.filter(s => s.aliases.some(a => words.includes(a) || (a.length >= 4 && q.includes(a))));
    if (sHit.length > 0) {
      return {
        text: `Matched in Abdul's CV:\n${sHit.map(s => `• ${s.name} — ${s.group}`).join("\n")}`,
        actions: [{ label: "View Tech Stack", href: "#skills" }]
      };
    }
    return {
      text: "I searched Abdul Muaid's entire CV and portfolio, but didn't find an exact match for that phrase. Try asking about:\n• His current role at Eposmatic\n• Software Developer Internship\n• E-Commerce Final Year Project\n• Specific skills (PHP, Java, Spring Boot, MySQL, React, etc.)\n• Education history, Figma designs, or WhatsApp contact",
      actions: [{ label: "Download CV (PDF)", fn: "cv" }, { label: "WhatsApp", href: "https://wa.me/923335510609", ext: true }]
    };
  }

  // Avoid showing both specific role + experience_all redundantly
  const picks = [];
  for (const s of scored) {
    if (s.topic.id === "experience_all" && picks.some(p => p.id === "eposmatic" || p.id === "internship")) continue;
    if ((s.topic.id === "eposmatic" || s.topic.id === "internship") && picks.some(p => p.id === "experience_all")) continue;
    if (picks.length === 0 || (s.score >= 4 && picks.length < 2)) picks.push(s.topic);
  }

  const combinedText = picks.map(p => p.answer()).join("\n\n");
  const seenLabels = new Set();
  const combinedActions = [];
  for (const p of picks) {
    for (const a of (p.actions || [])) {
      if (!seenLabels.has(a.label) && combinedActions.length < 3) {
        seenLabels.add(a.label);
        combinedActions.push(a);
      }
    }
  }

  return { text: combinedText, actions: combinedActions };
}

function runQuery(q) {
  const clean = q.trim();
  if (!clean) return;
  addMsg("user", "> " + clean);
  const typing = addMsg("ai", "Searching CV index...");
  setTimeout(() => {
    typing.remove();
    const res = generateSmartAnswer(clean);
    addMsg("ai", res.text, res.actions);
  }, 240);
}

document.getElementById("ai-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = aiInput.value.trim();
  if (!v) return;
  aiInput.value = "";
  runQuery(v);
});
document.querySelectorAll(".ai-chip").forEach(ch => ch.addEventListener("click", () => {
  aiDock.classList.remove("hidden");
  aiDock.classList.add("flex");
  runQuery(ch.dataset.q);
}));

document.getElementById("ai-toggle-top").addEventListener("click", () => {
  aiDock.classList.toggle("hidden");
  aiDock.classList.toggle("flex");
  setTimeout(() => aiInput.focus(), 50);
});
document.getElementById("ai-close-btn").addEventListener("click", () => {
  aiDock.classList.add("hidden");
  aiDock.classList.remove("flex");
});

window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    aiDock.classList.remove("hidden");
    aiDock.classList.add("flex");
    setTimeout(() => aiInput.focus(), 40);
  }
});

addMsg("ai", "CV index online. Ask natural questions about Abdul Muaid — e.g. \"What does he do at Eposmatic?\", \"Does he know Spring Boot or React?\", \"Tell me about his education and contact\".");
