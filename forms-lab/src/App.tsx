import { useId, useState } from 'react'
import { z } from 'zod'

export const bookingSchema = z.object({
  title: z.string()
    .trim()
    .min(3, 'Название должно содержать хотя бы 3 символа.')
    .max(50, 'Название должно содержать не более 50 символов.'),
  participants: z.number({ error: 'Укажите количество числом.' })
    .int('Укажите целое число.')
    .min(1, 'Минимум один участник.')
    .max(8, 'Максимум восемь участников.'),
})

export type Booking = z.infer<typeof bookingSchema>

type Result = { ok: true; data: Booking } | { ok: false; errors: string[] }

const samples = {
  valid:  { title: '  Роботы  ', participants: 2 },
  string: { title: 'Роботы',     participants: '2' },
  blank:  { title: '   ',        participants: 9 },
}

export default function App() {
  const inputId = useId()
  const [input, setInput] = useState(JSON.stringify(samples.valid, null, 2))
  const [result, setResult] = useState<Result | null>(null)

  function loadSample(name: keyof typeof samples) {
    setInput(JSON.stringify(samples[name], null, 2))
    setResult(null)
  }

  function validateJson() {
    let data: unknown
    try {
      data = JSON.parse(input)
    } catch {
      setResult({ ok: false, errors: ['Сначала исправьте синтаксис JSON.'] })
      return
    }

    const parsed = bookingSchema.safeParse(data)
    setResult(parsed.success
      ? { ok: true, data: parsed.data }
      : {
          ok: false,
          errors: parsed.error.issues.map((issue) =>
            [issue.path.join('.'), issue.message].filter(Boolean).join(' — ')),
        })
  }

  return (
    <form className="lab-form" onSubmit={(event) => { event.preventDefault(); validateJson() }}
      aria-label="Проверка JSON"
    >
      <div className="demo-actions">
        <button type="button" onClick={() => loadSample('valid')}>Верные значения</button>
        <button type="button" onClick={() => loadSample('string')}>Число строкой</button>
        <button type="button" onClick={() => loadSample('blank')}>Пробелы и девять</button>
      </div>
      <label htmlFor={inputId}>Данные в формате JSON</label>
      <textarea id={inputId} rows={4} value={input}
        onChange={(event) => { setInput(event.target.value); setResult(null) }}
      />
      <div className="demo-actions"><button type="submit">Проверить данные</button></div>
      {result?.ok && <output>{JSON.stringify(result.data)}</output>}
      {result && !result.ok && <ul className="demo-errors" role="alert">
        {result.errors.map((error, index) => <li key={index}>{error}</li>)}
      </ul>}
    </form>
  )
}