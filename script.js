(function () {
  emailjs.init("-pTGqDHZ90HhEbkaY"); // replace with your EmailJS public key
})();

// Attach event listener to the form
window.onload = function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // prevent page reload

    // Collect form data
    const templateParams = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value,
    };

    // Send email using EmailJS
    emailjs.send("service_zpecfkp", "template_q6voq18", templateParams).then(
      function (response) {
        alert("Email sent successfully!");
        console.log("SUCCESS!", response.status, response.text);
      },
      function (error) {
        alert("Failed to send email. Check console for details.");
        console.error("FAILED...", error);
      },
    );
  });
};

const menuButton = document.querySelector(".mobile-menu-button");
const navLinks = document.querySelector(".nav-links");
if (menuButton) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
      history.pushState(null, null, targetId);
    }
  });
});
const observeElements = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".process-step, .specialty-card, .gallery-item")
    .forEach((el) => {
      el.classList.add("fade-in");
      observer.observe(el);
    });
};
document.addEventListener("DOMContentLoaded", () => {
  observeElements();
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 300) {
        current = section.getAttribute("id");
      }
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
});
