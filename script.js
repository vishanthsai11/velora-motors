const categoryButtons = document.querySelectorAll(".category-tabs button");
const modelCards = document.querySelectorAll(".model-card");
const bookingModal = document.getElementById("bookingModal");
const modalModel = document.getElementById("modalModel");
const modalPrice = document.getElementById("modalPrice");
const bookingForm = document.getElementById("bookingForm");
const bookingDetails = document.getElementById("bookingDetails");
const bookingSuccess = document.getElementById("bookingSuccess");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalModelImageName = document.getElementById("modalModelImageName");
const modalSpecs = document.getElementById("modalSpecs");
const successModel = document.getElementById("successModel");
const confirmationModal = document.getElementById("confirmationModal");
const confirmationModel = document.getElementById("confirmationModel");
const profileModal = document.getElementById("profileModal");
const profileButton = document.getElementById("profileButton");
const profileForm = document.getElementById("profileForm");
const profileEdit = document.getElementById("profileEdit");
const profileSave = profileForm.querySelector(".profile-save");
const profileAvatar = document.getElementById("profileAvatar");
const profileTitle = document.getElementById("profileTitle");
const reservedCount = document.getElementById("reservedCount");
const reservedVehicleList = document.getElementById("reservedVehicleList");

let activeCard = null;

function getProfile() {
  try {
    return JSON.parse(localStorage.getItem("veloraProfile")) || null;
  } catch (_) {
    return null;
  }
}

function getReservations() {
  try {
    return JSON.parse(localStorage.getItem("veloraReservations")) || [];
  } catch (_) {
    return [];
  }
}

function saveReservation(modelName, card) {
  const reservations = getReservations();
  if (reservations.some((item) => item.name === modelName)) return;

  reservations.push({
    name: modelName,
    category: card.querySelector(".model-info p").textContent,
    price: card.querySelector(".reserve-button").dataset.price,
    image: card.querySelector(".model-image img").src,
  });
  localStorage.setItem("veloraReservations", JSON.stringify(reservations));
  renderReservations();
}

function renderReservations() {
  const reservations = getReservations();
  reservedCount.textContent = reservations.length;

  if (!reservations.length) {
    reservedVehicleList.innerHTML = '<p class="reserved-vehicle-empty">No reserved vehicles yet.</p>';
  } else {
    reservedVehicleList.innerHTML = reservations.map((item) => `
      <div class="reserved-vehicle">
        <img src="${item.image}" alt="${item.name}" />
        <div><strong>${item.name}</strong><span>${item.category}</span></div>
        <span>${item.price}</span>
      </div>
    `).join("");
  }

  reservations.forEach((reservation) => {
    modelCards.forEach((card) => {
      const button = card.querySelector(".reserve-button");
      if (button.dataset.model !== reservation.name) return;
      button.setAttribute("aria-label", `${reservation.name} reserved`);
      button.classList.add("reserved");
      button.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>';
      const tag = card.querySelector(".model-tag");
      if (tag) tag.textContent = "Reserved";
    });
  });
}

function setProfileFieldsReadonly(readonly) {
  Array.from(profileForm.elements).forEach((input) => {
    if (input instanceof HTMLInputElement) input.readOnly = readonly;
  });
}

function loadProfile() {
  const profile = getProfile();
  const nameInput = profileForm.elements.name;
  const emailInput = profileForm.elements.email;
  const phoneInput = profileForm.elements.phone;

  nameInput.value = profile?.name || "";
  emailInput.value = profile?.email || "";
  phoneInput.value = profile?.phone || "";
  setProfileFieldsReadonly(true);
  profileSave.hidden = true;
  profileEdit.hidden = false;

  const displayName = profile?.name?.trim() || "Velora Member";
  profileTitle.textContent = displayName;
  profileAvatar.textContent = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "VM";
}

loadProfile();
renderReservations();

function fillBookingProfile() {
  const profile = getProfile();

  const nameInput = bookingForm.elements.name;
  const emailInput = bookingForm.elements.email;
  const phoneInput = bookingForm.elements.phone;

  nameInput.value = profile?.name || "";
  emailInput.value = profile?.email || "";
  phoneInput.value = profile?.phone || "";

  [nameInput, emailInput, phoneInput].forEach((input) => {
    input.readOnly = Boolean(profile);
  });
}

fillBookingProfile();

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;
    modelCards.forEach((card) => {
      const matches = category === "all" || card.dataset.category.includes(category);
      card.classList.toggle("hidden", !matches);
    });
  });
});

function openVehicle(card) {
  activeCard = card;
  const button = card.querySelector(".reserve-button");
  const modelName = button.dataset.model;
  const image = card.querySelector(".model-image img");
  const specs = Array.from(card.querySelectorAll(".model-specs div")).map((item) => ({
    value: item.querySelector("strong").textContent,
    label: item.querySelector("span").textContent,
  }));

  modalModel.textContent = modelName;
  modalModelImageName.textContent = modelName;
  modalPrice.textContent = button.dataset.price;
  modalImage.src = image.src;
  modalImage.alt = image.alt;
  modalCategory.textContent = card.querySelector(".model-info p").textContent;
  modalSpecs.innerHTML = specs.map((spec) =>
    `<div><strong>${spec.value}</strong><span>${spec.label}</span></div>`
  ).join("");

  bookingDetails.hidden = false;
  bookingSuccess.hidden = true;
  fillBookingProfile();
  bookingModal.showModal();
}

document.querySelectorAll(".reserve-button").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    openVehicle(button.closest(".model-card"));
  });
});

modelCards.forEach((card) => {
  card.addEventListener("click", () => openVehicle(card));
});

document.querySelector(".modal-close").addEventListener("click", () => {
  bookingModal.close();
});

document.querySelector(".success-close").addEventListener("click", () => {
  bookingModal.close();
});

document.querySelector(".confirmation-close").addEventListener("click", () => {
  confirmationModal.close();
  window.location.href = "index.html#discover";
});

document.querySelector(".confirmation-done").addEventListener("click", () => {
  confirmationModal.close();
  window.location.href = "index.html#discover";
});

confirmationModal.addEventListener("click", (event) => {
  if (event.target === confirmationModal) {
    confirmationModal.close();
    window.location.href = "index.html#discover";
  }
});

profileButton.addEventListener("click", () => {
  loadProfile();
  renderReservations();
  profileModal.showModal();
});

document.querySelector(".profile-close").addEventListener("click", () => {
  profileModal.close();
});

profileModal.addEventListener("click", (event) => {
  if (event.target === profileModal) profileModal.close();
});

profileEdit.addEventListener("click", () => {
  setProfileFieldsReadonly(false);
  profileEdit.hidden = true;
  profileSave.hidden = false;
  profileForm.elements.name.focus();
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = new FormData(profileForm);
  const updatedProfile = {
    name: profile.get("name").trim(),
    email: profile.get("email").trim(),
    phone: profile.get("phone").trim(),
  };

  localStorage.setItem("veloraProfile", JSON.stringify(updatedProfile));
  loadProfile();
  fillBookingProfile();
});

bookingModal.addEventListener("click", (event) => {
  if (event.target === bookingModal) bookingModal.close();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const submitButton = bookingForm.querySelector(".form-submit");
  submitButton.textContent = "Confirming reservation";
  submitButton.disabled = true;

  window.setTimeout(() => {
    const modelName = modalModel.textContent;
    successModel.textContent = modelName;
    confirmationModel.textContent = modelName;

    if (activeCard) {
      const reserveButton = activeCard.querySelector(".reserve-button");
      reserveButton.setAttribute("aria-label", `${modelName} reserved`);
      reserveButton.classList.add("reserved");
      reserveButton.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>';
      const tag = activeCard.querySelector(".model-tag");
      if (tag) tag.textContent = "Reserved";
      saveReservation(modelName, activeCard);
    }

    submitButton.innerHTML = 'Complete reservation <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>';
    submitButton.disabled = false;
    bookingModal.close();
    confirmationModal.showModal();
  }, 700);
});
