let cardContainer = document.querySelector(".card-container");
let dados = [];

document.addEventListener("DOMContentLoaded", async () => {
    let resposta = await fetch("index.json");
    dados = await resposta.json();
    renderizarCards(dados);

    const botaoBusca = document.getElementById("botao-busca");
    botaoBusca.addEventListener("click", realizarBusca);
    const caixaBusca = document.getElementById("caixa-busca");
    caixaBusca.addEventListener("input", realizarBusca);
});

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("Card");
        article.innerHTML = `
        <img class="imlogo" src="${dado.logo}" alt="Logo do ${dado.nome}">  
        <h2>${dado.nome}</h2>
         <p>${dado.descricao}</p>
         <p><strong>${dado.historia}</strong></p>
         Para saber mais, <a href="${dado.link}" target="_blank">Clique aqui:</a>
         `;
        cardContainer.appendChild(article);
    }
}

function realizarBusca() {
    const termoBusca = document.getElementById("caixa-busca").value.toLowerCase();

    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca) ||
        dado.historia.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}
