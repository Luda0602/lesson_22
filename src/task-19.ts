let tasks: string[] = [];

function onLoad() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
  }
}

function onAddTask() {
  const taskInput = document.getElementById("taskInput") as HTMLInputElement;

  const task = taskInput.value;

  if (!task) return;

  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
}

function showRandomTask() {
  if (tasks.length === 0) return;

  const randomIndex = Math.floor(Math.random() * tasks.length);

  const isDone = confirm(`Виконати задачу: ${tasks[randomIndex]}?`);

  if (isDone) {
    tasks.splice(randomIndex, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}

window.onload = function () {
  onLoad();

  const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

  addBtn.onclick = onAddTask;

  setInterval(showRandomTask, 10000);
};
