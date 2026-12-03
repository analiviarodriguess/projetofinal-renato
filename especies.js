
const listaEspecies = document.querySelector("#lista-especies");

function adicionarEspecie(nome, detalhe, vista) {
  const item = document.createElement("li");
  item.className = "card";

  const titulo = document.createElement("strong");
  titulo.textContent = nome;

  const texto = document.createElement("p");
  texto.textContent = detalhe;

  item.append(titulo, texto);
  listaEspecies.append(item);
}

listar().then(avistamentos => {
  const vistas = especiesVistas(avistamentos);

  document.querySelector("#total-especies strong").textContent = vistas.length;

  carregarGuia()
    .then(guia => {
      listaEspecies.innerHTML = "";
      const nomesDoGuia = [];

      for (let i = 0; i < guia.length; i++) {
        const ave = guia[i];
        nomesDoGuia.push(ave.nome);
        adicionarEspecie(ave.nome, ave.cientifico, jaExiste(vistas, ave.nome));
      }

      for (let i = 0; i < vistas.length; i++) {
        if (!jaExiste(nomesDoGuia, vistas[i])) {
          adicionarEspecie(vistas[i], "Fora do guia", true);
        }
      }
    })
    .catch(() => {
      listaEspecies.innerHTML = "<li class='vazio'>Guia indisponível sem conexão.</li>";
    });
});
