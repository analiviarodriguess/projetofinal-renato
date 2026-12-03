
const form = document.querySelector("#form-avistamento");
const botaoLocalizacao = document.querySelector("#btn-localizacao");
let localAtual = null;

const sugestoes = document.querySelector("#sugestoes-especies");

carregarGuia()
  .then(guia => {
    for (let i = 0; i < guia.length; i++) {
      const opcao = document.createElement("option");
      opcao.value = guia[i].nome;
      sugestoes.append(opcao);
    }
  })
  .catch(() => {
    console.log("Guia de espécies indisponível offline.");
  });

botaoLocalizacao.addEventListener("click", () => {
  aviso("Buscando localização...");

  pegarLocalizacao()
    .then(local => {
      localAtual = local;
      aviso("Localização adicionada: " + local.lat.toFixed(5) + ", " + local.lon.toFixed(5));
    })
    .catch(erro => {
      if (erro.code === 1) {
        aviso("Você negou a permissão de localização.");
      } else if (erro.code === 3) {
        aviso("Demorou demais para encontrar a localização. Tente de novo.");
      } else {
        aviso("Não foi possível obter a localização.");
      }
    });
});

form.addEventListener("submit", evento => {
  evento.preventDefault();

  const avistamento = {
    especie: form.especie.value.trim(),
    quantidade: Number(form.quantidade.value),
    comportamento: form.comportamento.value,
    observacao: form.observacao.value.trim(),
    data: new Date().toISOString(),
    local: localAtual
  };

  listar()
    .then(lista => {
      const vistas = especiesVistas(lista);
      const ehNova = !jaExiste(vistas, avistamento.especie);

      return salvar(avistamento).then(() => {
        if (ehNova) {
          return notificar(
            "Nova espécie na sua lista!",
            avistamento.especie + " — agora são " + (vistas.length + 1) + " espécies"
          );
        }

        return notificar(
          "Avistamento registrado",
          avistamento.especie + " (x" + avistamento.quantidade + ")"
        );
      });
    })
    .then(() => {
      location.href = "index.html";
    })
    .catch(() => {
      alert("Não foi possível salvar o avistamento.");
    });
});
