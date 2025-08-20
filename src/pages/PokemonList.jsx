import React from 'react';
import { Link } from 'react-router-dom';
import { pokemon } from '../data';

const PokemonList = () => {
  return (
    <div style={{ padding: '1rem' }}>
      <h2>Pokémon List</h2>
      <ul>
        {pokemon.map((p) => (
          <li key={p.id}>
            <Link to={`/pokemon/${p.name.toLowerCase()}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PokemonList;