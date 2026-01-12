import axios from 'axios';
import './Pokemon.css';

export const fetchPokemons = async () => {
    try {
        const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=100');
        const pokemons = response.data.results;
        
        // Fetch details for each pokemon
        const detailedPokemons = await Promise.all(pokemons.map(async (pokemon: any) => {
            const details = await axios.get(pokemon.url);
            
            // Check if price is already stored, otherwise generate a random price
            const storedPrice = localStorage.getItem(`pokemon_${details.data.name}_price`);
            const pokemonPrice = storedPrice ? parseFloat(storedPrice) : Math.floor(Math.random() * 100) + 1; // Random price or stored price
            
            // Save price to localStorage if not already stored
            if (!storedPrice) {
                localStorage.setItem(`pokemon_${details.data.name}_price`, pokemonPrice.toString());
            }
            
            return {
                name: details.data.name,
                img: details.data.sprites.front_default,
                price: pokemonPrice,
            };
        }));
        
        return detailedPokemons;
    } catch (error) {
        console.error('Error fetching Pokemons:', error);
        return [];
    }
};