const STORAGE_KEY = "aesthetic-todo-tasks";

const state = {
  tasks: [],
};

const elements = {
  input: document.getElementById("taskInput"),
  addButton: document.getElementById("addTaskBtn"),
  list: document.getElementById("taskList"),
  empty: document.getElementById("emptyState"),
};

function createTask(text) {
  return {
    id: (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`).toString(),
    text,
    completed: false,
  };
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (task) =>
        task &&
        typeof task.id === "string" &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean"
    );
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
}

function renderTasks() {
  elements.list.innerHTML = "";

  state.tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;
    item.dataset.taskId = task.id;

    const main = document.createElement("div");
    main.className = "task-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-toggle";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark "${task.text}" as completed`);

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete "${task.text}"`);

    main.append(checkbox, text);
    item.append(main, deleteButton);
    elements.list.appendChild(item);
  });

  elements.empty.hidden = state.tasks.length > 0;
}

function addTask() {
  const text = elements.input.value.trim();
  if (!text) {
    elements.input.focus();
    return;
  }

  state.tasks.unshift(createTask(text));
  saveTasks();
  renderTasks();
  elements.input.value = "";
  elements.input.focus();
}

function toggleTask(taskId) {
  state.tasks = state.tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(taskId) {
  state.tasks = state.tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
}

function handleListClick(event) {
  const item = event.target.closest(".task-item");
  if (!item) return;

  const taskId = item.dataset.taskId;
  if (!taskId) return;

  if (event.target.classList.contains("delete-btn")) {
    deleteTask(taskId);
  }
}

function handleListChange(event) {
  const item = event.target.closest(".task-item");
  if (!item || !event.target.classList.contains("task-toggle")) return;
  const taskId = item.dataset.taskId;
  if (!taskId) return;
  toggleTask(taskId);
}

function attachEvents() {
  elements.addButton.addEventListener("click", addTask);
  elements.input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") addTask();
  });
  elements.list.addEventListener("click", handleListClick);
  elements.list.addEventListener("change", handleListChange);
}

function init() {
  state.tasks = loadTasks();
  attachEvents();
  renderTasks();
}

init();
