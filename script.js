const redirectButtons = document.querySelectorAll(".redirect-button");
const yearElement = document.querySelector("#currentYear");

redirectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetUrl = button.dataset.url;

    if (!targetUrl || targetUrl.includes("exemplu-platforma")) {
      alert("Inlocuieste linkul din atributul data-url cu adresa reala a website-ului.");
      return;
    }

    window.location.href = targetUrl;
  });
});

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
