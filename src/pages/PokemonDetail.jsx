import React from 'react';
import { useParams } from 'react-router-dom';
import { pokemon } from '../data';

const PokemonDetail = () => {
  const { name } = useParams();
  const selected = pokemon.find(p => p.name.toLowerCase() === name);

  if (!selected) {
    return <p style={{ padding: '1rem' }}>Pokémon not found!</p>;
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h2>{selected.name}</h2>
      <p>Type: {selected.type}</p>
    </div>
  );
};

export default PokemonDetail;