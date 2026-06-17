import axios from 'axios';

const getPokemon = async (pokemonUrl) => {
    try {
        const pokemonResponse = await axios.get(pokemonUrl);
        const pokemonData = pokemonResponse.data;

        return {
            id: pokemonData.id,
            name: pokemonData.name,
            image: pokemonData.sprites.other['official-artwork'].front_default || pokemonData.sprites.front_default,
            height: pokemonData.height,
        }
    } catch (error) {
        console.error(error)
        return []
    }
}

export default getPokemon