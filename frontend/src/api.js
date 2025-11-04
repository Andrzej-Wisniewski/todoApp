const API_URL = '/api/tasks';

export async function fetchTasks() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Błąd przy pobieraniu zadań.');
  return res.json();
}

export async function createTask(task) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  if (!res.ok) throw new Error('Błąd przy tworzeniu zadania.');
  return res.json();
}

export async function updateTask(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Błąd przy aktualizacji zadania.');
  return res.json();
}

export async function deleteTask(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Błąd przy usuwaniu zadania.');
}
