export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) return <p>Brak zadań</p>;

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <li key={t._id} className={t.completed ? 'done' : ''}>
          <label>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => onToggle(t._id)}
            />
            {t.title}
          </label>
          <button onClick={() => onDelete(t._id)}>Usuń</button>
        </li>
      ))}
    </ul>
  );
}
