const loginDialog = document.querySelector("#login-dialog");
const openLoginButton = document.querySelector("#open-login");
const closeLoginButton = document.querySelector("#close-login");

openLoginButton.addEventListener("click", () => {
  loginDialog.showModal();
});

closeLoginButton.addEventListener("click", () => {
  loginDialog.close();
});

document.querySelectorAll(".favorite-button").forEach((button) => {
  button.addEventListener("click", () => {
    const active = button.classList.toggle("active");

    button.setAttribute("aria-pressed", active);

    button.textContent = active ? "♥" : "♡";
  });
});
