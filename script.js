let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// TIME
function updateTime() {
  const now = new Date();
  document.getElementById("time").innerText =
    now.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
}
setInterval(updateTime, 1000);
updateTime();

// SAVE
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ADD TASK
function addTask() {
  const text = document.getElementById("taskInput").value;
  const priority = document.getElementById("priority").value;

  if (!text) return alert("Isi tugas dulu!");

  tasks.push({
    text,
    priority,
    done: false
  });

  document.getElementById("taskInput").value = "";
  save();
  render();
}

// TOGGLE
function toggle(i) {
  tasks[i].done = !tasks[i].done;
  save();
  render();
}

// DELETE ONE
function deleteTask(i) {
  tasks.splice(i, 1);
  save();
  render();
}

// DELETE ALL
function deleteAll() {
  if (confirm("Hapus semua?")) {
    tasks = [];
    save();
    render();
  }
}

// PRIORITY COLOR
function getColor(priority) {
  if (priority === "low") return "border-l-4 border-green-400";
  if (priority === "medium") return "border-l-4 border-yellow-400";
  if (priority === "high") return "border-l-4 border-red-500";
}

// RENDER
function render() {
  const todo = document.getElementById("todo");
  const done = document.getElementById("done");

  todo.innerHTML = "";
  done.innerHTML = "";

  tasks.forEach((task, i) => {
    const div = document.createElement("div");
    div.className = `flex justify-between items-center bg-gray-100 p-2 rounded-lg ${getColor(task.priority)}`;

    const left = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onclick = () => toggle(i);

    const span = document.createElement("span");
    span.className = "ml-2";
    span.innerText = task.text;
    if (task.done) span.classList.add("line-through", "text-gray-400");

    left.appendChild(checkbox);
    left.appendChild(span);

    const del = document.createElement("button");
    del.innerText = "❌";
    del.onclick = () => deleteTask(i);

    div.appendChild(left);
    div.appendChild(del);

    if (task.done) {
      done.appendChild(div);
    } else {
      todo.appendChild(div);
    }
  });
}

render();