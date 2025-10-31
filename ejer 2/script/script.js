document.querySelector(".form2").addEventListener("submit", function (e) {
  e.preventDefault();
  const nombre = document.querySelector("#nombre2").value;
  const email = document.querySelector("#email2").value;
  const outputDiv = document.querySelector(".output2");

  outputDiv.innerHTML = "";

  const pNombre = document.createElement("p");
  pNombre.innerHTML = `<strong>Nombre:</strong> ${nombre}`;
  const pEmail = document.createElement("p");
  pEmail.innerHTML = `<strong>Email:</strong> ${email}`;

  outputDiv.appendChild(pNombre);
  outputDiv.appendChild(pEmail);
});
