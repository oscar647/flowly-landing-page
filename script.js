// Accordéon FAQ
document.querySelectorAll(".faq-item").forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("active"));

    if (!isActive) {
      item.classList.add("active");
    }
  });
});

// Menu mobile (burger) — simple bascule de la nav pour petits écrans
const burger = document.getElementById("burger");
const navLinks = document.querySelector(".nav__links");

burger.addEventListener("click", () => {
  const isOpen = navLinks.style.display === "flex";
  navLinks.style.display = isOpen ? "none" : "flex";
  navLinks.style.flexDirection = "column";
  navLinks.style.position = "absolute";
  navLinks.style.top = "60px";
  navLinks.style.left = "0";
  navLinks.style.right = "0";
  navLinks.style.background = "#0A0A0F";
  navLinks.style.padding = "20px 32px";
  navLinks.style.borderBottom = "1px solid #232330";
});
