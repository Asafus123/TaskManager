class Task {
  constructor(data) {
    this.id = crypto.randomUUID();
    this.title = data.title;
    this.description = data.description;
    this.completed = false;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  update(data) {
    if (data.title !== undefined) this.title = data.title;
    if (data.completed !== undefined) this.completed = data.completed;
    if (data.description !== undefined) this.description = data.description;

    this.updatedAt = new Date();
  }
}

class TaskManager {
  constructor() {
    this.tasks = [];
  }

  list() {
    return this.tasks;
  }

  get(id) {
    return this.tasks.find((task) => task.id === id) || null;
  }

  create(data) {
    const task = new Task(data);
    this.tasks.push(task);
    return task;
  }

  update(id, data) {
    const task = this.get(id);
    if (!task) return null;
    task.update(data);
    return task;
  }

  remove(id) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;
    const [task] = this.tasks.splice(index, 1);
    return task;
  }
}

const taskManager = new TaskManager();

const taskForm = document.querySelector("#task-form");
const taskTitleInput = document.querySelector("#task-title-input");
const taskDescriptionInput = document.querySelector("#task-description-input");
const taskList = document.querySelector("#task-list");

function createTaskUpdatedAt(updatedAt) {
  const taskUpdatedAt = document.createElement("small");
  taskUpdatedAt.setAttribute("id", "task-updated-at");
  taskUpdatedAt.textContent = `Last updated at ${updatedAt.toLocaleString()}`;
  return taskUpdatedAt;
}

function createTaskCreatedAt(createAt) {
  const taskCreatedAt = document.createElement("small");
  taskCreatedAt.setAttribute("id", "task-created-at");
  taskCreatedAt.textContent = `Created at ${createAt.toLocaleString()}`;
  return taskCreatedAt;
}

function createTaskFooter() {
  const taskFooter = document.createElement("footer");
  taskFooter.setAttribute("id", "task-footer");
  return taskFooter;
}

function createTaskDescription(description, completed) {
  const taskDescription = document.createElement("p");
  taskDescription.setAttribute("id", "task-description");
  taskDescription.textContent = description;
  if (completed) {
    taskDescription.style.textDecoration = "line-through";
  }
  return taskDescription;
}

function createTaskMain() {
  const taskMain = document.createElement("main");
  taskMain.setAttribute("id", "task-main");
  return taskMain;
}

function createTaskDeleteButton(id) {
  const taskDeleteButton = document.createElement("button");
  taskDeleteButton.setAttribute("id", "task-delete-button");
  taskDeleteButton.textContent = "Delete";
  taskDeleteButton.addEventListener("click", () => {
    taskManager.remove(id);
    render();
  });
  return taskDeleteButton;
}

function createTaskTitle(title) {
  const taskTitle = document.createElement("span");
  taskTitle.setAttribute("id", "task-title");
  taskTitle.textContent = title;
  return taskTitle;
}

function createTaskCompleted(id, completed) {
  const taskCompleted = document.createElement("input");
  taskCompleted.setAttribute("id", "task-completed");
  taskCompleted.setAttribute("type", "checkbox");
  taskCompleted.checked = completed;
  taskCompleted.addEventListener("input", () => {
    taskManager.update(id, { completed: !completed });
    render();
  });
  return taskCompleted;
}

function createTaskLabel(completed) {
  const taskLabel = document.createElement("label");
  taskLabel.setAttribute("id", "task-label");
  if (completed) {
    taskLabel.style.textDecoration = "line-through";
  }
  return taskLabel;
}

function createTaskHeader() {
  const taskHeader = document.createElement("header");
  taskHeader.setAttribute("id", "task-header");
  return taskHeader;
}

function createTaskItem(task) {
  const taskItem = document.createElement("article");
  taskItem.setAttribute("id", "task-item");

  // Header
  const taskHeader = createTaskHeader();
  const taskLabel = createTaskLabel(task.completed);
  const taskCompleted = createTaskCompleted(task.id, task.completed);
  const taskTitle = createTaskTitle(task.title);
  const taskDeleteButton = createTaskDeleteButton(task.id);
  taskLabel.append(taskCompleted, taskTitle);
  taskHeader.append(taskLabel, taskDeleteButton);

  // Main
  const taskMain = createTaskMain();
  const taskDescription = createTaskDescription(
    task.description,
    task.completed
  );
  taskMain.appendChild(taskDescription);

  // Footer
  const taskFooter = createTaskFooter();
  const taskCreatedAt = createTaskCreatedAt(task.createdAt);
  const taskUpdatedAt = createTaskUpdatedAt(task.updatedAt);
  taskFooter.append(taskCreatedAt, " | ", taskUpdatedAt);

  taskItem.append(taskHeader, taskMain, taskFooter);
  return taskItem;
}

function render() {
  taskList.innerHTML = "";

  if (taskManager.list().length === 0) {
    const taskListEmpty = document.createElement("p");
    taskListEmpty.textContent = "There are no tasks yet.";
    taskList.appendChild(taskListEmpty);
  }

  taskManager.list().forEach((task) => {
    const taskItem = createTaskItem(task);
    taskList.appendChild(taskItem);
  });
}

function resetForm() {
  taskTitleInput.value = "";
  taskDescriptionInput.value = "";
  taskTitleInput.focus();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  taskManager.create({
    title: taskTitleInput.value,
    description: taskDescriptionInput.value,
  });

  console.log(taskManager.list());

  render();
  resetForm();
});
