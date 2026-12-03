
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}

function atualizarStatus() {
  const status = document.querySelector("#status-rede");

  if (status) {
    if (navigator.onLine) {
      status.textContent = "Online";
      status.className = "status";
    } else {
      status.textContent = "Offline";
      status.className = "status offline";
    }
  }
}

window.addEventListener("online", atualizarStatus);
window.addEventListener("offline", atualizarStatus);
atualizarStatus();

function aplicarTema() {
  if (localStorage.getItem("tema") === "escuro") {
    document.body.classList.add("escuro");
  } else {
    document.body.classList.remove("escuro");
  }
}

aplicarTema();

function aviso(texto) {
  const mensagem = document.querySelector("#aviso");

  if (mensagem) {
    mensagem.textContent = texto;
  }
}

function carregarGuia() {
  return fetch("./especies.json").then(resposta => resposta.json());
}

function jaExiste(lista, nome) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].toLowerCase() === nome.toLowerCase()) {
      return true;
    }
  }

  return false;
}

function especiesVistas(avistamentos) {
  const vistas = [];

  for (let i = 0; i < avistamentos.length; i++) {
    const nome = avistamentos[i].especie;

    if (!jaExiste(vistas, nome)) {
      vistas.push(nome);
    }
  }

  return vistas;
}
