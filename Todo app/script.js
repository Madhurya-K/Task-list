document.getElementById('taskForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('taskName').value.trim();
  const start = document.getElementById('startDate').value;
  const due = document.getElementById('dueDate').value;
  const priority = document.getElementById('priority').value;
  const status = document.getElementById('status').value;

  if (!name || !start || !due || !priority || !status) return;

  const li = document.createElement('li');
  const taskInfo = `
    <div class="task-info">
      <strong>📌 ${name}</strong>
      <span>📅 Start: ${start}</span>
      <span>⏳ Due: ${due}</span>
      <span>⚡ Priority: ${priority}</span>
      <span>📈 Status: <span class="task-status">${status}</span></span>
    </div>
    <div class="task-actions">
      <button class="complete-btn" onclick="markComplete(this)">Mark Complete</button>
      <button class="edit-btn" onclick="editTask(this)">Edit</button>
      <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    </div>
  `;

  li.innerHTML = taskInfo;
  document.getElementById('taskList').appendChild(li);

  document.getElementById('taskForm').reset();
});

function markComplete(btn) {
  const li = btn.closest('li');
  li.classList.toggle('completed');
  const statusSpan = li.querySelector('.task-status');
  statusSpan.textContent = li.classList.contains('completed') ? 'Completed' : 'In Progress';
}

function deleteTask(btn) {
  const li = btn.closest('li');
  li.remove();
}

function editTask(btn) {
  const li = btn.closest('li');
  const name = li.querySelector('strong').textContent.replace('📌 ', '');
  const start = li.querySelector('span:nth-child(2)').textContent.replace('📅 Start: ', '');
  const due = li.querySelector('span:nth-child(3)').textContent.replace('⏳ Due: ', '');
  const priority = li.querySelector('span:nth-child(4)').textContent.replace('⚡ Priority: ', '');
  const status = li.querySelector('.task-status').textContent;

  // Set form values
  document.getElementById('taskName').value = name;
  document.getElementById('startDate').value = start;
  document.getElementById('dueDate').value = due;
  document.getElementById('priority').value = priority;
  document.getElementById('status').value = status;

  li.remove();
}
