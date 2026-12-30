const currentYear = document.querySelector("[data-current-year]");
const mobileMenu = document.querySelector(".mobile-nav");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.open = false;
  });
});

const contactForm = document.getElementById("contact-form");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = new FormData(contactForm);
  const subject = encodeURIComponent(form.get("subject"));
  const body = encodeURIComponent(
    `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`,
  );

  window.location.href = `mailto:mekidesmarye1919@gmail.com?subject=${subject}&body=${body}`;
});
