const taskForm = document.querySelector(".taskForm");
const taskList = document.querySelector(".taskList");
const clearTasksBtn = document.querySelector(".clearTasksBtn");

document.addEventListener("DOMContentLoaded", () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((taskText) => {
    const li = document.createElement("li");
    li.textContent = taskText;
    taskList.appendChild(li);
  });
});

taskForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const taskInput = document.querySelector("#taskInput");
  const taskText = taskInput.value.trim();

  if (taskText) {
    const li = document.createElement("li");
    li.textContent = taskText;
    taskList.appendChild(li);

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
  }
});

clearTasksBtn.addEventListener("click", function () {
  localStorage.removeItem("tasks");
  taskList.innerHTML = "";
});
