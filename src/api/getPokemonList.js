import axios from 'axios';

const getPokemonList = async () => {
    try {
        const listResponse = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=10&offset=0`);
        return listResponse.data.results;
    } catch (error) {
        console.error(error)
        return []
    }
}

export default getPokemonList