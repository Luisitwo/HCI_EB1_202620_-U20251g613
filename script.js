document.addEventListener("DOMContentLoaded", () => {
  /* ==================== NAVEGACIÓN POR PESTAÑAS ==================== */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const views = document.querySelectorAll(".view-section");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.view;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      views.forEach((v) => v.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(targetId).classList.add("active");
    });
  });

  /* ==================== VISTA 1: CONDUCTOR PARTICULAR ==================== */
  const carCatalog = {
    Toyota: [
      { model: "Yaris", fuel: "Gasohol Regular", note: "Motor eficiente 1.3L/1.5L optimizado para Regular en ciudad." },
      { model: "Corolla", fuel: "Gasohol Premium", note: "Recomendado para máxima limpieza de inyectores y rendimiento." },
      { model: "RAV4", fuel: "Gasohol Premium", note: "Ideal para motor de alta compresión y viajes en carretera." }
    ],
    Hyundai: [
      { model: "Accent", fuel: "Gasohol Regular", note: "Excelente equilibrio entre economía y potencia urbana." },
      { model: "Elantra", fuel: "Gasohol Premium", note: "Mejora la respuesta del motor y reduce residuos." },
      { model: "Tucson", fuel: "Gasohol Premium", note: "Recomendado para SUV de exigencia media-alta." }
    ],
    Kia: [
      { model: "Picanto", fuel: "Gasohol Regular", note: "Diseñado para bajo consumo diario con Regular." },
      { model: "Rio", fuel: "Gasohol Regular", note: "Compatible con Regular; Premium opcional en ruta larga." },
      { model: "Sportage", fuel: "Gasohol Premium", note: "Mayor octanaje para proteger el tren motriz." }
    ],
    Nissan: [
      { model: "Versa", fuel: "Gasohol Regular", note: "Alto rendimiento por galón en tráfico urbano." },
      { model: "Sentra", fuel: "Gasohol Premium", note: "Optimiza el desempeño y suavidad del motor." },
      { model: "Kicks", fuel: "Gasohol Premium", note: "Recomendado para mejor eficiencia en subidas y ruta." }
    ]
  };

  const brandSelect = document.getElementById("car-brand");
  const modelSelect = document.getElementById("car-model");
  const fuelForm = document.getElementById("fuel-form");
  const aiEmpty = document.getElementById("ai-fuel-empty");
  const aiResult = document.getElementById("ai-fuel-result");
  const vehicleSummary = document.getElementById("vehicle-summary");
  const fuelRecommendation = document.getElementById("fuel-recommendation");
  const fuelNote = document.getElementById("fuel-note");
  const btnEditCar = document.getElementById("btn-edit-car");
  const btnCompareFuel = document.getElementById("btn-compare-fuel");
  const comparisonBox = document.getElementById("fuel-comparison");
  const btnViewStations = document.getElementById("btn-view-stations");
  const stationsFeedback = document.getElementById("stations-feedback");

  brandSelect.addEventListener("change", () => {
    const brand = brandSelect.value;
    modelSelect.innerHTML = '<option value="">Elegir modelo</option>';

    if (!brand) {
      modelSelect.disabled = true;
      return;
    }

    carCatalog[brand].forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.model;
      opt.textContent = item.model;
      modelSelect.appendChild(opt);
    });
    modelSelect.disabled = false;
  });

  fuelForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const brand = brandSelect.value;
    const model = modelSelect.value;
    if (!brand || !model) return;

    const info = carCatalog[brand].find((c) => c.model === model);
    vehicleSummary.textContent = `Vehículo consultado: ${brand} ${model}`;
    fuelRecommendation.textContent = info.fuel;
    fuelNote.textContent = info.note;

    aiEmpty.classList.add("hidden");
    aiResult.classList.remove("hidden");
    comparisonBox.classList.add("hidden");
  });

  btnEditCar.addEventListener("click", () => {
    brandSelect.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  btnCompareFuel.addEventListener("click", () => {
    comparisonBox.classList.toggle("hidden");
  });

  btnViewStations.addEventListener("click", () => {
    stationsFeedback.textContent = "3 estaciones PETROPERÚ cercanas encontradas (a menos de 2.5 km).";
    stationsFeedback.classList.remove("hidden");
  });

  /* ==================== VISTA 2: TRANSPORTISTA EN RUTA ==================== */
  const offlineToggle = document.getElementById("offline-toggle");
  const offlineBanner = document.getElementById("offline-banner");
  const btnSearchRoute = document.getElementById("btn-search-route");
  const btnVoice = document.getElementById("btn-voice");
  const voiceLabel = document.getElementById("voice-label");
  const suggestionStation = document.getElementById("suggestion-station");
  const suggestionMeta = document.getElementById("suggestion-meta");
  const btnAcceptStop = document.getElementById("btn-accept-stop");
  const btnNextStop = document.getElementById("btn-next-stop");
  const stopConfirmation = document.getElementById("stop-confirmation");

  const routeStops = [
    {
      title: "Grifo Km 45 - Diésel OK - S/ 15.20",
      meta: "A 12 min de tu ubicación actual • Estacionamiento para carga pesada"
    },
    {
      title: "Grifo Km 52 - Diésel OK - S/ 15.35",
      meta: "A 19 min • Zona de descanso y surtidor rápido disponible"
    },
    {
      title: "Grifo Km 38 - Diésel OK - S/ 15.40",
      meta: "A 7 min • Atención 24 horas y stock completo"
    }
  ];

  let currentStopIndex = 0;

  function renderStop(index) {
    const stop = routeStops[index];
    suggestionStation.textContent = stop.title;
    suggestionMeta.textContent = stop.meta;
    stopConfirmation.classList.add("hidden");
  }

  offlineToggle.addEventListener("change", () => {
    offlineBanner.classList.toggle("hidden", !offlineToggle.checked);
  });

  btnNextStop.addEventListener("click", () => {
    currentStopIndex = (currentStopIndex + 1) % routeStops.length;
    renderStop(currentStopIndex);
  });

  btnSearchRoute.addEventListener("click", () => {
    currentStopIndex = 0;
    renderStop(currentStopIndex);
    stopConfirmation.textContent = "Ruta actualizada: se encontró la mejor parada con Diésel disponible.";
    stopConfirmation.classList.remove("hidden");
  });

  btnVoice.addEventListener("click", () => {
    btnVoice.disabled = true;
    voiceLabel.textContent = "Escuchando...";

    setTimeout(() => {
      currentStopIndex = (currentStopIndex + 1) % routeStops.length;
      renderStop(currentStopIndex);
      voiceLabel.textContent = "Voz";
      btnVoice.disabled = false;
    }, 1000);
  });

  btnAcceptStop.addEventListener("click", () => {
    stopConfirmation.textContent = `Parada confirmada: ${routeStops[currentStopIndex].title}. Navegación iniciada.`;
    stopConfirmation.classList.remove("hidden");
  });

  /* ==================== VISTA 3: EMPRESAS Y LOGÍSTICA ==================== */
  const corpLinks = document.querySelectorAll(".corp-link");
  const btnPrivacy = document.getElementById("btn-privacy");
  const privacyNotice = document.getElementById("privacy-notice");
  const stockAlertBox = document.getElementById("stock-alert-box");
  const alertIgnoredBox = document.getElementById("alert-ignored-box");
  const btnIgnoreAlert = document.getElementById("btn-ignore-alert");
  const btnRestoreAlert = document.getElementById("btn-restore-alert");
  const btnReviewOrder = document.getElementById("btn-review-order");
  const docCheckboxes = document.querySelectorAll(".doc-check");
  const logisticsFeedback = document.getElementById("logistics-feedback");

  corpLinks.forEach((link) => {
    link.addEventListener("click", () => {
      corpLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  btnPrivacy.addEventListener("click", () => {
    privacyNotice.classList.toggle("hidden");
  });

  btnIgnoreAlert.addEventListener("click", () => {
    stockAlertBox.classList.add("hidden");
    alertIgnoredBox.classList.remove("hidden");
  });

  btnRestoreAlert.addEventListener("click", () => {
    stockAlertBox.classList.remove("hidden");
    alertIgnoredBox.classList.add("hidden");
  });

  btnReviewOrder.addEventListener("click", () => {
    const unchecked = Array.from(docCheckboxes).filter((cb) => !cb.checked);

    logisticsFeedback.classList.remove("hidden", "confirm-banner", "error-banner");

    if (unchecked.length > 0) {
      const missing = unchecked.map((cb) => cb.value).join(", ");
      logisticsFeedback.textContent = `Faltan marcar documentos obligatorios: ${missing}.`;
      logisticsFeedback.classList.add("error-banner");
    } else {
      logisticsFeedback.textContent = "Pedido registrado correctamente. Todos los documentos han sido validados.";
      logisticsFeedback.classList.add("confirm-banner");
    }
  });
});
