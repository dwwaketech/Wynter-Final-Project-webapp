let tasks = [];
let currentFilter = "all";

// ADD TASK
function addTask() {
  const name = document.getElementById("taskInput").value.trim();

  if (name === "") {
    alert("Task cannot be empty");
    return;
  }

  const task = {
    id: Date.now(),
    name: name,
    priority: document.getElementById("priority").value,
    isImportant: document.getElementById("important").checked,
    isCompleted: document.getElementById("completed").checked,
    date: new Date().toLocaleDateString()
  };

  tasks.push(task);

  clearForm();
  renderTasks();
}

// CLEAR INPUT
function clearForm() {
  document.getElementById("taskInput").value = "";
  document.getElementById("important").checked = false;
  document.getElementById("completed").checked = false;
}

// RENDER TASKS
function renderTasks() {
  let output = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "completed") return task.isCompleted;
    if (currentFilter === "important") return task.isImportant;
    return true;
  });

  filteredTasks.forEach(task => {
    let style = "";
    if (task.isImportant) style += "color:red;";
    if (task.isCompleted) style += "text-decoration: line-through;";

    output += `
      <div class="${task.priority.toLowerCase()}" style="${style}">
        <strong>${task.name}</strong> (${task.priority})<br>
        📅 ${task.date}
        <br><br>
        <button onclick="toggleComplete(${task.id})">✔️</button>
        <button onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    `;
  });

  document.getElementById("taskmanager").innerHTML = output;

  // REQUIRED LOGGING
  console.log(JSON.stringify(tasks));
}

// DELETE TASK
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

// TOGGLE COMPLETE
function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
  );
  renderTasks();
}

// FILTER TASKS (small standout feature)
function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}