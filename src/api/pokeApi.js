const listAPI = 'https://pokeapi.co/api/v2/pokemon?limit=100&offset=0';

export const getPokemonList = async () => {
  try {
    const response = await fetch(listAPI);
    const data = await response.json();
    const pokemonPromises = data.results.map(async (pokemon) => {
      const pokemonResponse = await fetch(pokemon.url);
      const pokemonData = await pokemonResponse.json();

      return {
        id: pokemonData.id,
        name: pokemonData.name,
        image: pokemonData.sprites.front_default
      };
    });

    const pokemons = await Promise.all(pokemonPromises);

    return pokemons;

  } catch (error) {
    console.error('Erreur lors de la récupération des Pokémons :', error);
  }
};