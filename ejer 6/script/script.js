const colorBox = document.querySelector(".colorBox");

document.addEventListener("DOMContentLoaded", () => {
  const savedColor = localStorage.getItem("backgroundColor");
  if (savedColor) {
    colorBox.style.backgroundColor = savedColor;
  }
});

document.querySelector(".colorForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const color = document.querySelector("#colorPicker").value;
  localStorage.setItem("backgroundColor", color);
  colorBox.style.backgroundColor = color;
});
