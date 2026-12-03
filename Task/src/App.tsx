import { useId } from 'react';

function FormField({ error }: { error?: string }) {
  const baseId = useId();
  const hintId = `${baseId}-hint`;
  const errorId = `${baseId}-error`;
  const descriptionId = error ? errorId : hintId;

  return (
    <>
      <label htmlFor={baseId}>Имя</label>
      <input id={baseId} aria-describedby={descriptionId} />
      <p id={descriptionId}>{error ?? 'Введите имя участника'}</p>
    </>
  );
}

export default function App() {
  return (
    <>
      <form>
        <h2>Гость</h2>
        <FormField />
      </form>
      <form>
        <h2>Организатор</h2>
        <FormField error="Имя обязательно" />
      </form>
    </>
  );
}