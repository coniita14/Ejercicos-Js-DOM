document.querySelector(".form4").addEventListener("submit", function (e) {
  e.preventDefault();
  const form = new FormData(e.target);
  const data = Object.fromEntries(form.entries());
  localStorage.setItem("userData", JSON.stringify(data));
  document.querySelector(".output4").textContent =
    "Datos guardados en Local Storage.";
});
