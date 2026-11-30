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

const enquiryForm = document.getElementById("enquiry-form");
const formStatus = document.getElementById("form-status");

enquiryForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!enquiryForm.reportValidity()) return;

  const submitButton = enquiryForm.querySelector('button[type="submit"]');
  const originalButtonText = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  formStatus.textContent = "Sending your enquiry. Please wait…";

  try {
    const response = await fetch("https://formsubmit.co/ajax/helloemtechsolutions@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(Object.fromEntries(new FormData(enquiryForm)))
    });

    const result = await response.json();
    if (!response.ok || result.success === "false" || result.success === false) {
      throw new Error(result.message || "The enquiry could not be sent.");
    }

    enquiryForm.reset();
    formStatus.textContent = "Thank you! Your enquiry has been sent to Cyborg Tech. We will get back to you soon.";
  } catch (error) {
    formStatus.textContent = "Sorry, we couldn't send your enquiry right now. Please email helloemtechsolutions@gmail.com or call +234 806 631 0658.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
  }
});
