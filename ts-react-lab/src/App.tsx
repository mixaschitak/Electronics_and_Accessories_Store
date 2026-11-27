import { useState } from 'react';

const episodes = [
  { id: 'space', title: 'Космос рядом' },
  { id: 'lift', title: 'Космический лифт' },
  { id: 'forest', title: 'Ночная жизнь леса' },
  { id: 'city', title: 'Город на слух' },
];

export default function App() {

  const [query, setQuery] = useState('');

  const filtered = episodes.filter((episode) =>
    episode.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <main>
      <h1>Медиатека</h1>

      <label>
        Поиск по названию
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      <p>Найдено: {filtered.length}</p>

      {filtered.length === 0 ? (
        <p>Ничего не найдено</p>
      ) : (
        <ul>
          {filtered.map((episode) => (
            <li key={episode.id}>{episode.title}</li>
          ))}
        </ul>
      )}
    </main>
  );
}