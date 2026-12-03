import { useState } from 'react'
import { useForm } from 'react-hook-form'

type Guest = { name: string; email: string }

export default function App() {
  const [result, setResult] = useState<Guest | null>(null)
  
  const { 
    register, 
    handleSubmit, 
    reset, 
    formState: { errors } 
  } = useForm<Guest>({ 
    defaultValues: { name: '', email: '' } 
  })

  const onSubmit = (data: Guest) => {
    setResult(data)
  }

  const onError = () => {
    setResult(null)
  }

  const handleReset = () => {
    reset()
    setResult(null)
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit, onError)}>
      <div>
        <label>
          Имя
          <input 
            {...register("name", { required: "Введите имя" })} 
          />
        </label>
        {errors.name && <p>{errors.name.message}</p>}
      </div>

      <div>
        <label>
          Почта
          <input 
            type="email" 
            {...register("email", { required: "Введите почту" })} 
          />
        </label>
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <button type="submit">Отправить</button>
      <button type="button" onClick={handleReset}>Сбросить</button>

      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </form>
  )
}