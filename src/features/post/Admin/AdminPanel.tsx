import React, { useState, useEffect } from 'react';
import { fetchPokemons } from '../api/PokemonApi';

const AdminPanel: React.FC = () => {
    const [pokemons, setPokemons] = useState<any[]>([]);
    const [editingPokemon, setEditingPokemon] = useState<any | null>(null);
    const [newName, setNewName] = useState<string>('');
    const [newPrice, setNewPrice] = useState<number>(0);

    useEffect(() => {
        const fetchAndSetPokemons = async () => {
            const data = await fetchPokemons();
            setPokemons(data);
        };

        fetchAndSetPokemons();
    }, []);

    const handleEditClick = (pokemon: any) => {
        setEditingPokemon(pokemon);
        setNewName(pokemon.name);
        setNewPrice(pokemon.price);
    };

    const handleSaveClick = () => {
        if (editingPokemon) {
            const updatedPokemons = pokemons.map(pokemon => 
                pokemon.name === editingPokemon.name 
                ? { ...pokemon, name: newName, price: newPrice } 
                : pokemon
            );
            setPokemons(updatedPokemons);
            setEditingPokemon(null);

            localStorage.setItem(`pokemon_${newName}_price`, newPrice.toString());
        }
    };

    const handleDeleteClick = (pokemonName: string) => {
        const updatedPokemons = pokemons.filter(pokemon => pokemon.name !== pokemonName);
        setPokemons(updatedPokemons);

        localStorage.removeItem(`pokemon_${pokemonName}_price`);
    };

    return (
        <div>
            <h1>Admin Panel</h1>
            <ul>
                {pokemons.map(pokemon => (
                    <li key={pokemon.name}>
                        {editingPokemon && editingPokemon.name === pokemon.name ? (
                            <div>
                                <input
                                    type="text"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                />
                                <input
                                    type="number"
                                    value={newPrice}
                                    onChange={(e) => setNewPrice(parseFloat(e.target.value))}
                                />
                                <button onClick={handleSaveClick}>Save</button>
                            </div>
                        ) : (
                            <div>
                                <span>{pokemon.name}</span>
                                <span>{pokemon.price}</span>
                                <button onClick={() => handleEditClick(pokemon)}>Edit</button>
                                <button onClick={() => handleDeleteClick(pokemon.name)}>Delete</button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminPanel;
