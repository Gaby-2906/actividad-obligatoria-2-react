import { Character } from '../types/character.types';

interface ItemCardProps {
  character: Character;
}

export const ItemCard = ({ character }: ItemCardProps) => {
  const traducirEstado = (status: string) => {
    if (status === 'Alive') return 'Vivo 🟢';
    if (status === 'Dead') return 'Muerto 🔴';
    return 'Desconocido ⚪';
  };

  const traducirEspecie = (species: string) => {
    if (species === 'Human') return 'Humano';
    if (species === 'Alien') return 'Alienígena';
    if (species === 'Humanoid') return 'Humanoide';
    if (species === 'Poopybutthole') return 'Especie de Poopybutthole';
    if (species === 'Mythological Creature') return 'Criatura Mitológica';
    if (species === 'Robot') return 'Robot';
    return 'Desconocido';
  };

  return (
    <div className="card">
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p><strong>Especie:</strong> {traducirEspecie(character.species)}</p>
      <p><strong>Estado:</strong> {traducirEstado(character.status)}</p>
    </div>
  );
};