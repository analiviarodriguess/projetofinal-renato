
const selectTema = document.querySelector("#tema");
const botaoNotificacoes = document.querySelector("#btn-notificacoes");
const botaoApagar = document.querySelector("#btn-apagar");

selectTema.value = localStorage.getItem("tema") || "claro";

selectTema.addEventListener("change", () => {
  localStorage.setItem("tema", selectTema.value);
  aplicarTema();
});

botaoNotificacoes.addEventListener("click", () => {
  pedirPermissao().then(estado => {
    aviso("Notificações: " + estado);
  });
});

botaoApagar.addEventListener("click", () => {
  if (!confirm("Apagar todos os avistamentos? Isso não pode ser desfeito.")) {
    return;
  }

  limpar().then(() => {
    aviso("Todos os avistamentos foram apagados.");
  });
});
