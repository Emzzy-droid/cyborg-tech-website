const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.textContent = open ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Cyborg Tech enquiry: ${form.get("interest")}`);
  const body = encodeURIComponent(
    `Hello Cyborg Tech,\n\nI would like to make an enquiry.\n\nName: ${form.get("name")}\nEmail: ${form.get("email")}\nInterest: ${form.get("interest")}\nMessage: ${form.get("message") || "Not provided"}\n\nThank you.`
  );
  window.location.href = `mailto:helloemtechsolutions@gmail.com?subject=${subject}&body=${body}`;
});
