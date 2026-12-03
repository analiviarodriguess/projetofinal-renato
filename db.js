
const NOME_BANCO = "aves-db";
const NOME_STORE = "avistamentos";

function promessa(pedido) {
  return new Promise((resolve, reject) => {
    pedido.onsuccess = () => resolve(pedido.result);
    pedido.onerror = () => reject(pedido.error);
  });
}

function abrirBanco() {
  const pedido = indexedDB.open(NOME_BANCO, 1);

  pedido.onupgradeneeded = () => {
    pedido.result.createObjectStore(NOME_STORE, {
      keyPath: "id",
      autoIncrement: true
    });
  };

  return promessa(pedido);
}

function store(modo) {
  return abrirBanco().then(db =>
    db.transaction(NOME_STORE, modo).objectStore(NOME_STORE)
  );
}

function listar() {
  return store("readonly").then(s => promessa(s.getAll()));
}

function salvar(registro) {
  return store("readwrite").then(s => promessa(s.add(registro)));
}

function excluir(id) {
  return store("readwrite").then(s => promessa(s.delete(id)));
}

function limpar() {
  return store("readwrite").then(s => promessa(s.clear()));
}
