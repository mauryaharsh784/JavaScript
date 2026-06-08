

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    const offset = 60; // For sticky nav
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: "smooth"
    });

    
    document.getElementById("navMenu").classList.remove("show");
  });
});


const menuBtn = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});


const learnMoreBtn = document.getElementById("learnMoreBtn");
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");

learnMoreBtn.addEventListener("click", () => {
  modal.style.display = "block";
});

modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target == modal) modal.style.display = "none";
});


const toggleBtn = document.getElementById("toggleAboutBtn");
const aboutText = document.getElementById("aboutText");

toggleBtn.addEventListener("click", () => {
  if (aboutText.classList.contains("collapsed")) {
    aboutText.classList.remove("collapsed");
    aboutText.classList.add("expanded");
    toggleBtn.textContent = "Read Less";
  } else {
    aboutText.classList.remove("expanded");
    aboutText.classList.add("collapsed");
    toggleBtn.textContent = "Read More";
  }
});


document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    alert(`${card.querySelector("h3").textContent} selected!`);
  });
});


window.addEventListener("load", () => {
  document.querySelector(".fade-text").classList.add("visible");
});
