const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const bookingForm = document.querySelector(".booking-form");
const serviceSelect = bookingForm.querySelector('[name="service"]');
const dateInput = bookingForm.querySelector('[name="date"]');
const formStatus = bookingForm.querySelector(".form-status");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  });
});

document.querySelectorAll(".service-book").forEach((button) => {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.service;
    document.querySelector("#agendar").scrollIntoView({ behavior: "smooth" });
    serviceSelect.focus({ preventScroll: true });
  });
});

const now = new Date();
const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
dateInput.min = localToday;

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const name = formData.get("name").trim();
  const service = formData.get("service");
  const [year, month, day] = formData.get("date").split("-");
  formStatus.textContent = `Pedido de demonstração registrado, ${name}: ${service} para ${day}/${month}/${year}. Este protótipo não envia nem confirma reservas; entre em contato com o salão para combinar seu horário.`;
  bookingForm.reset();
  dateInput.min = localToday;
});
