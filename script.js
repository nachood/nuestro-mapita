const places = {
  home: {
    kicker: "Casa Mor",
    title: "Tu lugar bonito",
    template: "tpl-home",
    text: "Mor, aunqe estemos en paises distintos escuchar tu voz y verte asi me hace sentir cerca. Sos mi casa y lugar seguro con auriculares rosas"
  },
  tulips: {
    kicker: "Jardín Tul",
    title: "Para mi ORMOSA",
    template: "tpl-tulips",
    text: "Cada tulipan de este jardin guarda una forma distinta de decirte cosas como, me gusta tu ternura, tu risa, tus enojitos de mentira y esa forma tuya de volver suave mis dias"
  },
  bridge: {
    kicker: "Puente Argentina-Paraguay",
    title: "Kilómetros chiquitos",
    template: "tpl-bridge",
    text: "De mi lado hay empanadas, del tuyo chipa, y en el medio estan, mis ganas de que me chupes la pij.. EM DIGO DIGO, t amo mucho <3"
  },
  music: {
    kicker: "Cafecito Sabrina",
    title: "La playlist rosa",
    template: "tpl-music",
    text: "Este lugar suena a Sabrina, vos siendo tan linda sin esforzarte y a mi pensando que algunas canciones quedan mejor cuando me acuerdo de vos.. GUUDBAAI"
  },
  arcade: {
    kicker: "Arcade Duo",
    title: "Mi duo favorito",
    template: "tpl-arcade",
    text: "Tengo clarisimo que jugar con vos hace que cualquier partida valga mas. En lol, valorant o lo que sea, mi mejor lobby es con vos <3"
  },
  moon: {
    kicker: "Luna de llamada",
    title: "Tierna y graciosa",
    template: "tpl-moon",
    text: "Me encanta cuando sos toda dulce y de golpe sale tu version de insulto con cariño. Esa mezcla tuya me da demasiada risa y demasiadas ganas de quedarme <3"
  },
  paint: {
    kicker: "Dibujito nuestro",
    title: "OBRA MAESTRA",
    template: "tpl-paint",
    text: "Este dibujito tarde taanto, xq no podia replicar lo hermosa que sos *- * (me hice mas pelo lo admito jijij)"
  },
  final: {
    kicker: "Portal final",
    title: "Casi tres meses",
    template: "tpl-final",
    text: "Uf, como pasa el tiempo casi 3 meses, no me voy a cansar de repetirte que me gustas en lo tierno, en lo graciosa que sos, en lo dormilona y nuestras llamadas de noche y en cada detalle que me hace pensar: Si, es la correcta, amo a mi mujer <3"
  }
};

const visited = new Set();
const modal = document.querySelector("#memory-modal");
const media = document.querySelector("#memory-media");
const kicker = document.querySelector("#memory-kicker");
const title = document.querySelector("#memory-title");
const text = document.querySelector("#memory-text");
const count = document.querySelector("#visited-count");
const finalButton = document.querySelector('[data-place="final"].place');

function openPlace(placeKey) {
  const place = places[placeKey];

  if (!place || (placeKey === "final" && finalButton.disabled)) {
    pulseFinalHint();
    return;
  }

  visited.add(placeKey);
  document.querySelectorAll(`[data-place="${placeKey}"]`).forEach((button) => {
    button.classList.add("visited");
  });

  updateProgress();
  renderMemory(place);
  modal.showModal();
}

function renderMemory(place) {
  const template = document.querySelector(`#${place.template}`);
  media.replaceChildren(template.content.cloneNode(true));
  kicker.textContent = place.kicker;
  title.textContent = place.title;
  text.textContent = place.text;
}

function updateProgress() {
  count.textContent = visited.size;

  if (visited.size >= 7) {
    finalButton.disabled = false;
    finalButton.classList.add("unlocked");
    finalButton.querySelector(".place-name").textContent = "Portal abierto";
  }
}

function pulseFinalHint() {
  finalButton.animate(
    [
      { transform: "translate(-50%, -50%) scale(1)" },
      { transform: "translate(-50%, -50%) scale(1.08)" },
      { transform: "translate(-50%, -50%) scale(1)" }
    ],
    { duration: 520, easing: "ease-out" }
  );
}

function closeModal() {
  modal.close();
}

document.querySelectorAll("[data-place]").forEach((button) => {
  button.addEventListener("click", () => openPlace(button.dataset.place));
});

document.querySelector(".close-modal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.open) {
    closeModal();
  }
});
