/* =========================================================
   VINAYAK PORTFOLIO — script.js
   1. Mobile navigation menu
   2. "Show more" button in About section
   3. Contact form validation + confirmation message
   4. Scroll reveal animation
   5. Highlight the current section in the menu
   6. Footer year
   ========================================================= */

// Tell CSS that JavaScript is running (used for the reveal animation).
document.documentElement.classList.add("js");

/* ---------- 1. Mobile navigation menu ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

// Open or close the menu
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", function () {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

// Close the menu after a link is clicked (on phones)
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// Close the menu with the Escape key (keyboard accessibility)
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});

/* ---------- 2. "Show more" button in About ---------- */
const toggleMore = document.getElementById("toggleMore");
const moreInfo = document.getElementById("moreInfo");

toggleMore.addEventListener("click", function () {
  const isHidden = moreInfo.hidden;
  moreInfo.hidden = !isHidden;                       // show or hide
  toggleMore.textContent = isHidden ? "Show less" : "Show more";
  toggleMore.setAttribute("aria-expanded", isHidden);
});

/* ---------- 3. Contact form validation ---------- */
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("formSuccess");

// Show an error under a field (or clear it if message is empty)
function showError(input, message) {
  const field = input.parentElement;                 // the .field div
  const errorText = field.querySelector(".error");
  errorText.textContent = message;
  field.classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "");
}

// Simple email pattern: something@something.something
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();                            // stop the page from reloading
  successMsg.textContent = "";

  // Use form.elements (form.name would give the form's own name attribute)
  const name = form.elements["name"];
  const email = form.elements["email"];
  const message = form.elements["message"];
  let isValid = true;
  let firstInvalid = null;

  // Check name
  if (name.value.trim().length < 2) {
    showError(name, "Please enter your name (at least 2 characters).");
    isValid = false;
    firstInvalid = firstInvalid || name;
  } else {
    showError(name, "");
  }

  // Check email
  if (email.value.trim() === "") {
    showError(email, "Please enter your email.");
    isValid = false;
    firstInvalid = firstInvalid || email;
  } else if (!isValidEmail(email.value.trim())) {
    showError(email, "Please enter a valid email, like name@example.com.");
    isValid = false;
    firstInvalid = firstInvalid || email;
  } else {
    showError(email, "");
  }

  // Check message
  if (message.value.trim().length < 10) {
    showError(message, "Please write a message (at least 10 characters).");
    isValid = false;
    firstInvalid = firstInvalid || message;
  } else {
    showError(message, "");
  }

  if (!isValid) {
    firstInvalid.focus();                            // move focus to the first problem
    return;
  }

  // Everything is valid: show the confirmation and clear the form.
  // (This demo doesn't send the message anywhere; it only confirms on screen.)
  successMsg.textContent =
    "Thanks, " + name.value.trim() + "! Your message has been received.";
  form.reset();
});

// Clear a field's error as soon as the user starts typing again
form.querySelectorAll("input, textarea").forEach(function (input) {
  input.addEventListener("input", function () {
    showError(input, "");
  });
});

/* ---------- 4. Scroll reveal animation ---------- */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);            // animate only once
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });
} else {
  // Older browsers: just show everything
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

/* ---------- 5. Highlight current section in the menu ---------- */
const sections = document.querySelectorAll("main section[id]");
const menuLinks = navLinks.querySelectorAll("a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        menuLinks.forEach(function (link) {
          const isCurrent = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", isCurrent);
          if (isCurrent) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });
}

/* ---------- 6. Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
