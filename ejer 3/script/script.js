document.querySelector(".form3").addEventListener("submit", function (e) {
  e.preventDefault();
  const form = new FormData(e.target);
  const data = Object.fromEntries(form.entries());
  document.querySelector(".output3").textContent = JSON.stringify(
    data,
    null,
    2
  );
});
