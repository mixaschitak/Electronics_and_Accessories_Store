import { useState } from 'react';

type EventItem = { id: string; title: string }

// 1. Добавляем типизированные props selected и onToggle
type CardProps = { 
  item: EventItem; 
  selected: boolean; 
  onToggle: (id: string) => void; 
}

const events: EventItem[] = [
  { id: 'bike', title: 'Ночной велозаезд' },
  { id: 'photo', title: 'Фотоохота' },
  { id: 'sound', title: 'Тихий концерт' },
]

function EventCard({ item, selected, onToggle }: CardProps) {
  return (
    <li>
      {item.title}{' '}
      <button 
        type="button" 
        onClick={() => onToggle(item.id)}
      >
        {/* Подпись кнопки зависит от selected */}
        {selected ? 'Убрать' : 'В программу'}
      </button>
    </li>
  )
}

export default function App() {
  // 2. Храним поисковый запрос и массив выбранных ID
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Функция переключения (добавить/удалить)
  const toggleEvent = (id: string) => {
    setSelectedIds((prevIds) => 
      prevIds.includes(id)
        ? prevIds.filter((itemId) => itemId !== id)
        : [...prevIds, id]
    );
  };

  // 2. Отфильтрованный каталог (по поиску)
  const filteredCatalog = events.filter(event => 
    event.title.toLowerCase().includes(query.toLowerCase())
  );

  // 2. Личная программа (по выбранным ID)
  const myProgram = events.filter(event => 
    selectedIds.includes(event.id)
  );

  return (
    <main>
      <h1>Моя фестивальная программа</h1>
      
      <label>
        Поиск{' '}
        <input 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
        />
      </label>

      {/* Каталог */}
      <ul>
        {filteredCatalog.map(event => (
          <EventCard 
            key={event.id} 
            item={event} 
            selected={selectedIds.includes(event.id)}
            onToggle={toggleEvent}
          />
        ))}
      </ul>

      {/* 3. Блок "Моя программа" */}
      <h2>Моя программа ({myProgram.length})</h2>
      
      {myProgram.length === 0 ? (
        <p>Программа пуста</p>
      ) : (
        <ul>
          {myProgram.map(event => (
            <EventCard 
              key={event.id} 
              item={event} 
              selected={true} // В программе всегда "Убрать"
              onToggle={toggleEvent}
            />
          ))}
        </ul>
      )}
    </main>
  )
}