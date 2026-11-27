import { useState } from 'react'

const gear = [
  { id: 'map', title: 'Карта' },
  { id: 'water', title: 'Фляга' },
  { id: 'lamp', title: 'Фонарь' },
]

export default function App() {
  const [packedIds, setPackedIds] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setPackedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    )
  }

  const packedItems = gear.filter((item) => packedIds.includes(item.id))

  return (
    <main>
      <h1>Снаряжение</h1>
      <ul>
        {gear.map((item) => {
          const isPacked = packedIds.includes(item.id)
          return (
            <li key={item.id}>
              {item.title}{' '}
              <button type="button" onClick={() => toggleItem(item.id)}>
                {isPacked ? 'Убрать' : 'Упаковать'}
              </button>
            </li>
          )
        })}
      </ul>
      <h2>Рюкзак</h2>
      {packedItems.length === 0 ? (
        <p>Рюкзак пуст</p>
      ) : (
        <p>Предметов: {packedItems.length} ({packedItems.map(i => i.title).join(', ')})</p>
      )}
    </main>
  )
}