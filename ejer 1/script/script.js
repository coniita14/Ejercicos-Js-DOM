document.querySelector(".form1").addEventListener("submit", function (e) {
  e.preventDefault();
  const nombre = document.querySelector("#nombre").value;
  const email = document.querySelector("#email").value;
  const outputDiv = document.querySelector(".output1");
  outputDiv.innerHTML = `<p><strong>Nombre:</strong> ${nombre}</p><p><strong>Email:</strong> ${email}</p>`;
});
