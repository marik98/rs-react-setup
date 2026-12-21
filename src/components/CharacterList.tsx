import { Link } from 'react-router';
import type { Character } from '../types';

interface CharacterListProps {
  characters: Character[];
  queryString: string;
}

export function CharacterList({ characters, queryString }: CharacterListProps) {
  if (characters.length === 0) {
    return <p>Ничего не найдено</p>;
  }

  return (
    <ul className="character-list">
      {characters.map((character) => (
        <li key={character.id} className="character-item">
          <Link
            to={{
              pathname: `/characters/${character.id}`,
              search: queryString ? `?${queryString}` : '',
            }}
          >
            <img src={character.image} alt={character.name} width={48} height={48} />
            <span>{character.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
