// Smooth Scroll
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Toggle Menu
document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Form Validation + Direct Email Submission
document.getElementById("contact-form").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  const submitButton = this.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    const response = await fetch("https://formspree.io/f/mwlbpppr", {
      method: "POST",
      headers: {
        "Accept": "application/json"
      },
      body: new FormData(this)
    });

    if (!response.ok) {
      throw new Error("Unable to send message");
    }

    const confirmation = document.getElementById("confirmation");
    confirmation.textContent = "Thanks! Your message was sent successfully.";
    confirmation.classList.remove("hidden");
    this.reset();
  } catch (error) {
    alert("Sorry, your message could not be sent. Please try again later.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send";
  }
});

// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 1) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// Intersection Observer for Intro Animation
// This will trigger the animation when the intro section comes into view
document.addEventListener("DOMContentLoaded", function() {
  const introText = document.querySelector('.intro-text');
  const introImage = document.querySelector('.intro-image');
  const introSection = document.getElementById('intro');
  const h1s = introText.querySelectorAll('h1');
  const h2s = introText.querySelectorAll('h2');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Remove and re-add class to restart animation
          h1s.forEach(h1 => {
            h1.classList.remove('animate-intro-h1');
            void h1.offsetWidth;
            h1.classList.add('animate-intro-h1');
          });
          h2s.forEach(h2 => {
            h2.classList.remove('animate-intro-h2');
            void h2.offsetWidth;
            h2.classList.add('animate-intro-h2');
          });
          introImage.classList.remove('animate-intro-image');
          void introImage.offsetWidth;
          introImage.classList.add('animate-intro-image');
        }
      });
    },
    { threshold: 0.1 }  // Trigger when 5% of the section is visible
  );

  observer.observe(introSection);
});

// Animate skill bars when skills section comes into view
// When the page loads, all progress bars have a width of 0.
// As you scroll to the skills section, each bar smoothly expands to its designated percentage.
document.addEventListener("DOMContentLoaded", function() {
  const skillsSection = document.getElementById('skills');
  const skillLevels = document.querySelectorAll('.skill-level');
  // Save original widths
  skillLevels.forEach(bar => {
    bar.dataset.targetWidth = bar.style.width;
    bar.style.width = "0";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animate to target width
          skillLevels.forEach(bar => {
            bar.style.width = bar.dataset.targetWidth;
          });
        } else {
          // Reset to 0 when out of view
          skillLevels.forEach(bar => {
            bar.style.width = "0";
          });
        }
      });
    },
    { threshold: 0.05 }   // Trigger when 5% of the section is visible
  );

  observer.observe(skillsSection);
});