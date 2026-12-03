import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().min(2, 'Укажите имя.'),
  receive: z.enum(['pickup', 'delivery']),
  address: z.string().trim(),
}).refine((value) => value.receive === 'pickup' || value.address.length >= 5, {
  path: ['address'],
  message: 'Для доставки нужен адрес от пяти символов.',
})

type Values = z.infer<typeof schema>

// Тип для результата: для самовывоза адрес не выводим
type RequestBody = { name: string } & (
  { receive: 'pickup' } | { receive: 'delivery'; address: string }
)

export default function App() {
  const [result, setResult] = useState<RequestBody | null>(null)

  const { control, register, handleSubmit, formState: { errors } } =
    useForm<Values>({
      resolver: zodResolver(schema),
      defaultValues: { name: '', receive: 'pickup', address: '' },
    })

  // Отслеживаем значение поля receive
  const receive = useWatch({ control, name: 'receive' })

  // Сборка тела запроса
  function onSubmit(values: Values) {
    if (values.receive === 'delivery') {
      setResult({ name: values.name, receive: values.receive, address: values.address })
    } else {
      // Для самовывоза выводим только общие поля и receive
      setResult({ name: values.name, receive: values.receive })
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <label>Имя <input {...register('name')} /></label>
      {errors.name && <p role="alert">{errors.name.message}</p>}

      <label>Способ получения
        <select {...register('receive')}>
          <option value="pickup">Самовывоз</option>
          <option value="delivery">Доставка</option>
        </select>
      </label>

      {/* Показываем поле адреса только при доставке */}
      {receive === 'delivery' && (
        <div>
          <label>Адрес <input {...register('address')} /></label>
          {errors.address && <p role="alert">{errors.address.message}</p>}
        </div>
      )}

      <button type="submit">Оформить</button>
      
      {/* Вывод результата */}
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </form>
  )
}