import { useState, useEffect } from 'react';
import PokemonCard from './components/PokemonCard.jsx';
import { getPokemonList } from './api/pokeApi.js';
import "./App.css";

const App = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPokemonList()
    .then((data) => {
      setPokemons(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className='loading'>Loading...</div>;
  if (error) return <div className='error'>Erreur : {error}</div>;

  return (
      <main style={{ padding: '20px', backgroundColor: '#121212', minHeight: '100vh', color: '#fff' }}>
        <h1>Pokedex</h1>
        <p>The first 100 pokemons, straight from PokéAPI.</p>

        <ul className='gridStyle'>
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            image={pokemon.image}
          />
        ))}
        </ul>
      </main>

  );  
}

export default App;