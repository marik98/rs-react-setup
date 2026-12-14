import { useState } from 'react';

export function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Тестовая ошибка для Error Boundary');
  }

  return (
    <button type="button" onClick={() => setShouldThrow(true)}>
      Тест Error Boundary
    </button>
  );
}
