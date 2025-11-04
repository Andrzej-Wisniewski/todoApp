import { useState } from 'react';

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Tytuł jest wymagany.');
      return;
    }
    await onCreate({ title });
    setTitle('');
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Wpisz zadanie ..."
      />
      <button type="submit">Dodaj</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
