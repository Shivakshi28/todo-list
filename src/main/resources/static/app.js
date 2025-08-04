const apiUrl = 'http://localhost:8080/tasks';

function fetchTasks() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(tasks => {
      document.getElementById('tasks').innerHTML =
        tasks.map(task =>
          `<li>
            ${task.title} ${task.completed ? "(Done)" : ""}
            <button onclick="completeTask(${task.id})">Complete</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
          </li>`
        ).join('');
    });
}

document.getElementById('todo-form').onsubmit = async function(e) {
  e.preventDefault();

  const titleInput = document.getElementById('title');
  const descInput = document.getElementById('desc');

  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (!title) return;

  try {
    await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    });

    // Clear form
    titleInput.value = '';
    descInput.value = '';
    titleInput.placeholder = 'Task title';
    descInput.placeholder = 'Description';

    // ✅ Show task container (remove hidden class or set display block)
    const taskContainer = document.getElementById('tasks');
    taskContainer.style.display = 'block'; // or remove `hidden` class if used

    // ✅ Fetch and show updated task list
    await fetchTasks();
  } catch (error) {
    console.error('Error adding task:', error);
  }
};


function completeTask(id) {
  fetch(`${apiUrl}/${id}/complete`, {method: 'PUT'}).then(fetchTasks);
}

function deleteTask(id) {
  fetch(`${apiUrl}/${id}`, {method: 'DELETE'}).then(fetchTasks);
}

function showTasks() {
  document.getElementById('tasks').style.display = 'block';
  fetchTasks(); 
}

function hideTasks() {
  document.getElementById('tasks').style.display = 'none';
}

fetchTasks();
