const projetos = [
  {
    projeto: "Vitrine da Saúde",
    curso: "Nutrição",
    equipe: ["Juan Carlos Ferreira Macedo", "Kevin das Neves dos Santos", "Igor França Cacique"],
    link: "https://iguinho939.github.io/sitepic3/",
    codigoFonte: false,
    imagem: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "PsiCare",
    curso: "Psicologia",
    equipe: ["Milena Santana de Jesus", "Sandro Silva Cardoso de Jesus"],
    link: "https://milena-stn-dejesus.github.io/prontuario-servidor/psicare-site-v2.html",
    codigoFonte: false,
    imagem: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "NutricSanta",
    curso: "Nutrição",
    equipe: ["Felipe Vitorino Moretti", "Giovane Guedes Santos", "Gustavo dos Santos Saldanha", "Ryan Ewerton Mendes Ferreira"],
    link: "https://fpvmoretti.github.io/Nutricsanta/",
    codigoFonte: false,
    imagem: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "HumaPsico",
    curso: "Psicologia",
    equipe: ["Matheus Vince Encarnação"],
    link: "https://matheusvincetec-boop.github.io/huma-psico/index.html",
    codigoFonte: false,
    imagem: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "Prontuário",
    curso: "Psicologia",
    equipe: ["Adonis Silveira Sousa"],
    link: "https://ymbckp0000000000.vercel.app/",
    codigoFonte: false,
    imagem: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "Prontuário",
    curso: "Psicologia",
    equipe: ["Davi Lupette Trigueiro Mariano", "Rafael Henrique da Silva Nazareth", "Rickson Moraes Brazelino", "Sofia Yuki Okita"],
    link: "https://rafaelnazareth.github.io/prontuario/",
    codigoFonte: false,
    imagem: "https://lanterna-education-ab.stream.prepr.io/2eo1e8mf4lqn/w_1200/psychology-new-syllabus-up-for-fe-in-2027-syllabus-change-details-banner.jpg"
  },
  {
    projeto: "Tec-Fit da Santa",
    curso: "Nutrição",
    equipe: ["Murilo Mateus Sousa Almeida", "Samuel Carlos da Silva"],
    link: "https://github.com/murilomateus3-svg/tec-fit-da-santa",
    codigoFonte: true,
    imagem: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "Prontuário",
    curso: "Psicologia",
    equipe: ["Andressa de Sales Fernandes", "Felipe Pedrosa Campos", "João Victor Ramos Pereira", "Luiz Gustavo Ferreira Albuquerque"],
    link: "https://github.com/AndressadeSales/ProntuarioPsicologicoFCMSCSP",
    codigoFonte: true,
    imagem: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "Nutrição na Gôndola",
    curso: "Nutrição",
    equipe: ["Beatriz Feitosa Oliveira", "Caroline Dias do Nascimento", "Jessica Julia Santos Boa Morte"],
    link: "https://carol-dias.github.io/PIC-NUTRI-O/",
    codigoFonte: false,
    imagem: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
  },
  {
    projeto: "Vinculum",
    curso: "Psicologia",
    equipe: ["Daniel dos Santos Dantas Junior", "Dilson Rodrigues Gonçalves Junior", "Isaac de Jesus Lima"],
    link: "https://isaacjesusjj.github.io/prontuario-eletronico/",
    codigoFonte: false,
    imagem: "https://bouve.northeastern.edu/wp-content/uploads/2024/01/What-Is-Applied-Psychology-Hero-Image.jpg"
  }
];

const gridEl = document.getElementById("projectsGrid");
const countEl = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "todos";
let currentSearch = "";

function renderProjects() {
  const term = currentSearch.trim().toLowerCase();

  const filtered = projetos.filter((item) => {
    const matchesFilter =
      currentFilter === "todos" ||
      (currentFilter === "codigo" && item.codigoFonte) ||
      item.curso === currentFilter;

    const matchesSearch =
      !term ||
      item.projeto.toLowerCase().includes(term) ||
      item.curso.toLowerCase().includes(term) ||
      item.equipe.some((member) => member.toLowerCase().includes(term));

    return matchesFilter && matchesSearch;
  });

  countEl.innerHTML = `Exibindo <strong>${filtered.length}</strong> de <strong>${projetos.length}</strong> projetos`;

  if (filtered.length === 0) {
    gridEl.innerHTML = `
      <div class="empty-state">
        <h3>Nenhum projeto encontrado</h3>
        <p>Tente ajustar os filtros ou pesquisar por outro termo.</p>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = filtered.map((item) => {
    const isPsi = item.curso === "Psicologia";
    const badgeClass = isPsi ? "badge-psicologia" : "badge-nutricao";
    const icon = isPsi ? "🧠" : "🥗";

    const sourceBadge = item.codigoFonte
      ? `<span class="badge-source"></> Código-fonte</span>`
      : "";

    const membersHTML = item.equipe.map((m) => `<li>${m}</li>`).join("");

    const actionHTML = item.link
      ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn-visit ${item.codigoFonte ? "btn-repo" : ""}">
           ${item.codigoFonte ? "Acessar Código-fonte / Projeto ↗" : "Acessar Site do Projeto ↗"}
         </a>`
      : `<span class="btn-disabled">Link em breve</span>`;

    return `
      <article class="project-card ${item.codigoFonte ? "has-source" : ""}">
        <div class="card-cover">
          <img src="${item.imagem}" alt="${item.projeto}" loading="lazy" />
          <div class="badges-overlay">
            <span class="badge-area ${badgeClass}">${icon} ${item.curso}</span>
            ${sourceBadge}
          </div>
        </div>
        <div class="card-body">
          <h2 class="project-title">${item.projeto}</h2>
          <div class="team-section">
            <div class="team-label">Equipe Desenvolvedora</div>
            <ul class="team-list">${membersHTML}</ul>
          </div>
          <div class="card-footer">${actionHTML}</div>
        </div>
      </article>
    `;
  }).join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderProjects();
});

renderProjects();