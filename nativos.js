
function pegarLocalizacao() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("sem suporte"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      posicao => {
        resolve({
          lat: posicao.coords.latitude,
          lon: posicao.coords.longitude
        });
      },
      erro => {
        reject(erro);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000
      }
    );
  });
}

function linkMapa(local) {
  return "https://www.openstreetmap.org/?mlat=" + local.lat +
    "&mlon=" + local.lon + "#map=17/" + local.lat + "/" + local.lon;
}

function compartilhar(texto) {
  if (navigator.share) {
    navigator.share({
      title: "Asas do Pantanal",
      text: texto
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(texto);
    alert("Texto copiado! Cole onde quiser compartilhar.");
  }
}

function pedirPermissao() {
  if (!("Notification" in window)) {
    return Promise.resolve("indisponível");
  }

  return Notification.requestPermission();
}

function notificar(titulo, corpo) {
  if (!("Notification" in window)) {
    return Promise.resolve();
  }

  if (Notification.permission !== "granted") {
    return Promise.resolve();
  }

  return navigator.serviceWorker.ready.then(reg => {
    return reg.showNotification(titulo, {
      body: corpo,
      icon: "./icons/icon-192.png"
    });
  });
}
