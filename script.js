// 1. Theme button: add or remove the "dark" class on body
const themeButton = document.querySelector("#theme-button");

function toggleTheme() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
}

themeButton.addEventListener("click", toggleTheme);

// 2. Contact form: check the values, nothing is sent
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#visitor-name");
const messageInput = document.querySelector("#visitor-message");
const feedback = document.querySelector("#form-feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (name.length === 0) {
    feedback.textContent = "Please enter your name.";
  } else if (message.length < 10) {
    feedback.textContent = "Your message should be at least 10 characters.";
  } else {
    feedback.textContent = `Thank you, ${name}! Your message passed the check (it was not sent).`;
  }
});
