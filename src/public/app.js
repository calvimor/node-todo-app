const API_URL = '/api/todos';

async function fetchTodos() {
  const res = await fetch(API_URL);
  const todos = await res.json();
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    if (todo.completed) li.classList.add('completed');

    const span = document.createElement('span');
    span.textContent = todo.title;

    const buttons = document.createElement('div');

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = todo.completed ? 'Undo' : 'Done';
    toggleBtn.onclick = async () => {
      await fetch(`${API_URL}/${todo.id}/toggle`, { method: 'PATCH' });
      fetchTodos();
    };

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = async () => {
      await fetch(`${API_URL}/${todo.id}`, { method: 'DELETE' });
      fetchTodos();
    };

    buttons.appendChild(toggleBtn);
    buttons.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(buttons);
    list.appendChild(li);
  });
}

document.getElementById('todo-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = document.getElementById('todo-input');
  const title = input.value.trim();
  if (title) {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    input.value = '';
    fetchTodos();
  }
});

fetchTodos();