
const listaAvistamentos = document.querySelector("#lista-avistamentos");

function criarCard(avistamento) {
  const item = document.createElement("li");
  item.className = "card";

  const data = new Date(avistamento.data).toLocaleString("pt-BR");

  const titulo = document.createElement("strong");
  titulo.textContent = avistamento.especie + " (x" + avistamento.quantidade + ")";

  const detalhes = document.createElement("p");
  detalhes.textContent = avistamento.comportamento + " - " + data;

  const observacao = document.createElement("p");
  observacao.textContent = avistamento.observacao;

  item.append(titulo, detalhes, observacao);

  let texto = "Avistei " + avistamento.quantidade + " " + avistamento.especie +
    " (" + avistamento.comportamento + ") em " + data + ".";

  if (avistamento.local) {
    const mapa = document.createElement("a");
    mapa.href = linkMapa(avistamento.local);
    mapa.target = "_blank";
    mapa.textContent = " Ver no mapa";

    const paragrafo = document.createElement("p");
    paragrafo.append(mapa);
    item.append(paragrafo);

    texto += " Local: " + linkMapa(avistamento.local);
  }

  const botaoCompartilhar = document.createElement("button");
  botaoCompartilhar.textContent = "Compartilhar";
  botaoCompartilhar.className = "secundario";

  botaoCompartilhar.addEventListener("click", () => {
    compartilhar(texto);
  });

  const botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.className = "perigo";

  botaoExcluir.addEventListener("click", () => {
    excluir(avistamento.id).then(mostrarAvistamentos);
  });

  item.append(botaoCompartilhar, botaoExcluir);

  return item;
}

function mostrarAvistamentos() {
  listar().then(lista => {
    listaAvistamentos.innerHTML = "";

    if (lista.length === 0) {
      listaAvistamentos.innerHTML = "<li class='vazio'>Nenhum avistamento ainda.</li>";
      return;
    }

    lista.reverse();

    for (let i = 0; i < lista.length; i++) {
      listaAvistamentos.append(criarCard(lista[i]));
    }
  });
}

mostrarAvistamentos();
