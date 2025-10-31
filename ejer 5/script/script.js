document.querySelector(".form5").addEventListener("submit", function (e) {
  e.preventDefault();
  const nombre = document.querySelector("#nombre5").value;
  const email = document.querySelector("#email5").value;
  localStorage.setItem("ej5Data", JSON.stringify({ nombre, email }));
  document.querySelector(".output5").textContent = "Datos guardados.";
});

document.querySelector(".limpiarBtn").addEventListener("click", function () {
  localStorage.removeItem("ej5Data");
  document.querySelector(".output5").textContent =
    "Local Storage y salida limpiados.";
});
