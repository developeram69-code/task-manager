const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  const deleteBtn = document.createElement("button");

  span.textContent = taskText;

  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  span.addEventListener("click", function () {
    span.classList.toggle("done");
  });

  li.append(span, deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  const tasks = taskList.querySelectorAll("li");

  tasks.forEach(function (task) {
    const taskText = task.querySelector("span").textContent.toLowerCase();

    task.style.display = taskText.includes(searchText) ? "flex" : "none";
  });
});
