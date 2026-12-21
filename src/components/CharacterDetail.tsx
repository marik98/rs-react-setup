import { useNavigate, useParams, useSearchParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

export function CharacterDetail() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data: character, loading, error } = useCharacter(id);

  function closeDetail() {
    const query = searchParams.toString();
    navigate({
      pathname: '/characters',
      search: query ? `?${query}` : '?page=1',
    });
  }

  return (
    <div className="detail">
      <button type="button" onClick={closeDetail}>
        Закрыть
      </button>

      {loading && <p>Загрузка персонажа…</p>}
      {error && <p role="alert">{error}</p>}

      {character && (
        <article>
          <h2>{character.name}</h2>
          <img src={character.image} alt={character.name} width={200} height={200} />
          <p>Статус: {character.status}</p>
          <p>Вид: {character.species}</p>
          <p>Пол: {character.gender}</p>
          <p>Локация: {character.location.name}</p>
        </article>
      )}
    </div>
  );
}
