const conteudo = document.getElementById("conteudo");

const dados = {
  sobre: `
    <h2>Sobre</h2>
    <p>Professora de Geografia com experiência no ensino e formação de estudantes, atuando na área de Ciências Humanas e Sociais Aplicadas.</p>
  `,

  formacao: `
    <h2>Formação Acadêmica</h2>
    <div class="card">
      <h3>Licenciatura em Geografia</h3>
      <p>UFPI</p>
    </div>
    <div class="card">
      <h3>Especialização em Geografia e Pesquisa</h3>
    </div>
    <div class="card">
      <h3>Especialização em Ciências Humanas e Sociais Aplicadas e o Mundo do Trabalho</h3>
    </div>
    <div class="card">
      <h3>Especialização em Docência do Ensino Superior</h3>
    </div>
  `,

  experiencia: `
    <h2>Experiência Profissional</h2>
    <div class="card">
      <p><strong>Professora de Geografia</strong></p>
      <p>7 anos de experiência</p>
     <div>
  `
};

// Seleciona os links do menu
const links = document.querySelectorAll("nav a");

// Função de clique
links.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const secao = this.getAttribute("href").replace("#", "");

    // Troca conteúdo
    conteudo.innerHTML = dados[secao];

    // Atualiza menu ativo
    links.forEach(l => l.classList.remove("ativo"));
    this.classList.add("ativo");
  });
});

// Conteúdo inicial (opcional)
conteudo.innerHTML = dados.sobre;