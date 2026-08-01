const WHATSAPP_NUMBER = "79142706776";

const form = document.getElementById("lead-form");
const note = document.getElementById("form-note");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const branch = String(data.get("branch") || "");

    const branchLabel =
      branch === "nikolaeva"
        ? "пр. Михаила Николаева, 26в"
        : branch === "lermontova"
          ? "ул. Лермонтова, 138д"
          : "не указан";

    const text = [
      "Здравствуйте! Хочу записаться на шиномонтаж.",
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Филиал: ${branchLabel}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");

    if (note) {
      note.hidden = false;
      note.textContent = "Открыли WhatsApp с вашей заявкой. Если окно не появилось — нажмите кнопку ещё раз.";
    }
  });
}

const revealItems = document.querySelectorAll(".service-list li, .flow-list li");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
