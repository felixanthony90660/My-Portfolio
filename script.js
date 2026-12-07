// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Animate Skill Progress Bars when Skills section enters viewport
const skillsSection = document.getElementById("skills");
const progressBars = document.querySelectorAll(".progress-fill");
let skillsAnimated = false;

const animateSkills = () => {
  if (skillsAnimated) return;
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 80) {
    progressBars.forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
    skillsAnimated = true;
  }
};

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);

// Contact Form Validation & Feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.style.color = "#dc2626";
    formStatus.textContent = "Please fill out all fields before submitting.";
    return;
  }

  formStatus.style.color = "#0f766e";
  formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
  contactForm.reset();
});

// Dynamic Copyright Year
document.getElementById("year").textContent = new Date().getFullYear();