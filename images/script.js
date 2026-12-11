
// Select the HTML elements we need to work with.
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyState = document.getElementById("empty-state");

// Load saved tasks from the browser.
let tasks = JSON.parse(localStorage.getItem("blueTideTasks")) || [];

// Save tasks in the browser.
function saveTasks() {
  localStorage.setItem("blueTideTasks", JSON.stringify(tasks));
}

// Listen for the form submission when the user adds a task.
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false
  });

  saveTasks(); // Save the new task.

  taskInput.value = "";
  renderTasks();
  taskInput.focus();
});

// Draw the task array on the page.
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const listItem = document.createElement("li");
    listItem.className = "task-item";

    if (task.completed) {
      listItem.classList.add("completed");
    }

    const completeButton = document.createElement("button");
    completeButton.className = "complete-button";
    completeButton.type = "button";
    completeButton.textContent = task.completed ? "✓" : "";
    completeButton.setAttribute(
      "aria-label",
      task.completed ? "Mark task as not complete" : "Mark task as complete"
    );

    completeButton.addEventListener("click", function () {
      task.completed = !task.completed;

      saveTasks(); // Save completion status.
      renderTasks();
    });

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "🐚";
    deleteButton.setAttribute("aria-label", "Delete task");

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (item) {
        return item.id !== task.id;
      });

      saveTasks(); // Save the list after deletion.
      renderTasks();
    });

    listItem.appendChild(completeButton);
    listItem.appendChild(taskText);
    listItem.appendChild(deleteButton);

    taskList.appendChild(listItem);
  });

  const total = tasks.length;

  const completed = tasks.filter(function (task) {
    return task.completed;
  }).length;

  taskCount.textContent =
    total + (total === 1 ? " task floating around" : " tasks floating around") +
    (total > 0 ? " · " + completed + " completed" : "");

  emptyState.style.display = total === 0 ? "block" : "none";
}

// Display saved tasks when the page opens.
renderTasks();
