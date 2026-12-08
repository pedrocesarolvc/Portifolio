/* =========================================================
   ✏️ EDITE AQUI: projetos, cursos e skills
   - site:   link do projeto no ar (deixe "" se não tiver)
   - codigo: link do repositório (deixe "" se for privado)
   ========================================================= */
const projetos = [
  {
    titulo: "SecureFlow",
    descricao: "Gateway de anonimização de dados (DLP/PII) com foco em LGPD: detecta e protege dados sensíveis antes que eles saiam do sistema.",
    tags: ["Python", "FastAPI", "Presidio/spaCy", "AES", "Docker"],
    site: "https://secureflow.pedrocesar.dev",
    codigo: "https://github.com/pedrocesarolvc/SecureFlow",
  },
  {
    titulo: "Lastro",
    descricao: "Sistema RAG corporativo para análise de documentos: perguntas em linguagem natural respondidas com base nos arquivos da empresa.",
    tags: ["Python", "FastAPI", "AWS Bedrock", "App Runner"],
    site: "https://rag.pedrocesar.dev",
    codigo: "https://github.com/pedrocesarolvc/projeto-rag",
  },
  {
    titulo: "SaaS de Agendamento",
    descricao: "Agenda online multi-tenant para barbearias, estúdios e oficinas, com autenticação JWT e painel em React.",
    tags: ["FastAPI", "JWT", "Multi-tenant", "PostgreSQL", "React"],
    site: "https://projeto-agenda-saas-1.onrender.com",
    codigo: "https://github.com/pedrocesarolvc/projeto-agenda-saas",
  },
];

const cursos = [
  { nome: "JavaScript e TypeScript Full Stack (Node, Express, React, Redux)", onde: "Udemy · Luiz Otávio Miranda", ano: "desde 2025", andamento: true },
  { nome: "AWS Lambda & Python", onde: "Udemy", ano: "2026", andamento: true },
  { nome: "Java com Spring Boot e Maven", onde: "DIO / Decola Tech", ano: "2025" },
  { nome: "HTML5, CSS e JavaScript", onde: "Curso em Vídeo · Gustavo Guanabara", ano: "2024" },
  { nome: "Inglês", onde: "CCAA / CNA", ano: "2017–2019" },
];

const skills = [
  "Python", "FastAPI", "React", "PostgreSQL", "AWS (Bedrock, Lambda, App Runner)",
  "Docker", "JWT", "Node.js", "JavaScript", "TypeScript", "Java", "Spring Boot",
  "HTML5", "CSS", "Git", "LGPD & Segurança de dados",
];

/* ========================================================= */

const icone = {
  site: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/></svg>',
  codigo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.6 16.6-1.4 1.4L1.2 12l6-6 1.4 1.4L4 12l4.6 4.6Zm6.8 0L20 12l-4.6-4.6L16.8 6l6 6-6 6-1.4-1.4Z"/></svg>',
};

document.getElementById("lista-projetos").innerHTML = projetos
  .map(
    (p, i) => `
    <article class="project">
      <div class="project-top">
        <span class="project-num">${String(i + 1).padStart(2, "0")}</span>
        ${p.site ? '<span class="project-live"><i></i> no ar</span>' : ""}
      </div>
      <h3>${p.titulo}</h3>
      <p>${p.descricao}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="project-links">
        ${p.site ? `<a href="${p.site}" target="_blank" rel="noopener">${icone.site} Ver online</a>` : ""}
        ${p.codigo ? `<a href="${p.codigo}" target="_blank" rel="noopener">${icone.codigo} Código</a>` : ""}
      </div>
    </article>`
  )
  .join("");

document.getElementById("lista-cursos").innerHTML = cursos
  .map(
    (c) => `
    <li>
      <div>
        <strong>${c.nome}</strong>
        <span>${c.onde} · ${c.ano}</span>
      </div>
      <em class="${c.andamento ? "doing" : "done"}">${c.andamento ? "em andamento" : "concluído"}</em>
    </li>`
  )
  .join("");

document.getElementById("lista-skills").innerHTML = skills
  .map((s) => `<span class="skill">${s}</span>`)
  .join("");

document.getElementById("ano").textContent = new Date().getFullYear();

/* Crachá balança levemente seguindo o mouse */
const badge = document.getElementById("badge");
const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (badge && !semMovimento && window.matchMedia("(hover: hover)").matches) {
  window.addEventListener("mousemove", (e) => {
    const r = badge.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
    badge.style.setProperty("--tilt", `${(-dx * 8).toFixed(2)}deg`);
  });
}
