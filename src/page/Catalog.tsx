import React, { useState, useEffect } from 'react';
import { fetchPokemons } from '../features/post/api/PokemonApi';
import { Link } from 'react-router-dom';
import logo from '/public/Pokemon_logo.svg.png';
import search from '../assets/icons/search-outline.svg';
import logIns from '../../public/LogIn-Icon.webp';
import signUps from '../../public/signIn-Icon.png';
import '../features/post/api/Pokemon.css';
import { useNavigate } from 'react-router-dom';

const Catalog: React.FC = () => {
  const [pokemons, setPokemons] = useState<any[]>(JSON.parse(localStorage.getItem('pokemons') || '[]'));
  const [basket, setBasket] = useState<any[]>(JSON.parse(localStorage.getItem('basket') || '[]'));
  const [isLoggedIn] = useState<boolean>(!!localStorage.getItem('name'));
  const [userRole] = useState<string | null>(localStorage.getItem('role'));
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pokemonsPerPage = 20;
  const [darkMode, setDarkMode] = useState(false);

  const nav = useNavigate();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = () => {
    localStorage.removeItem('name');
    localStorage.removeItem('role');
    nav('/login');
  };

  useEffect(() => {
    if (pokemons.length === 0) {
      const fetchAndSetPokemons = async () => {
        const data = await fetchPokemons();
        setPokemons(
          data.map((pokemon) => ({
            ...pokemon,
            name: localStorage.getItem(`pokemon_${pokemon.name}_name`) || pokemon.name,
            price: parseFloat(localStorage.getItem(`pokemon_${pokemon.name}_price`) || pokemon.price),
            img: localStorage.getItem(`pokemon_${pokemon.name}_img`) || pokemon.img,
          }))
        );
      };

      fetchAndSetPokemons();
    }
  }, [pokemons]);

  const handleAddToBasket = (pokemon: any) => {
    if (!isLoggedIn) {
      alert('You need to login first to add items to your basket.');
      return;
    }
    const existingItem = basket.find((item) => item.name === pokemon.name);
    if (existingItem) {
      const updatedBasket = basket.map((item) =>
        item.name === pokemon.name ? { ...item, quantity: item.quantity + 1 } : item
      );
      setBasket(updatedBasket);
      localStorage.setItem('basket', JSON.stringify(updatedBasket));
    } else {
      const updatedBasket = [...basket, { ...pokemon, quantity: 1 }];
      setBasket(updatedBasket);
      localStorage.setItem('basket', JSON.stringify(updatedBasket));
    }

    const storedPrice = localStorage.getItem(`pokemon_${pokemon.name}_price`);
    if (!storedPrice) {
      localStorage.setItem(`pokemon_${pokemon.name}_price`, pokemon.price.toString());
    }
  };

  const handleEditPokemon = (name: string, newName: string, newPrice: string, newImg: string) => {
    const updatedPokemons = pokemons.map((pokemon) => {
      if (pokemon.name === name) {
        return { ...pokemon, name: newName, price: parseFloat(newPrice), img: newImg };
      }
      return pokemon;
    });

    setPokemons(updatedPokemons);

    // Сохраняем изменения в localStorage
    localStorage.setItem(`pokemon_${name}_name`, newName);
    localStorage.setItem(`pokemon_${name}_price`, newPrice.toString());
    localStorage.setItem(`pokemon_${name}_img`, newImg);
    localStorage.setItem('pokemons', JSON.stringify(updatedPokemons));
  };

  const handleDeletePokemon = (name: string) => {
    const updatedPokemons = pokemons.filter((pokemon) => pokemon.name !== name);
    setPokemons(updatedPokemons);

    // Обновляем localStorage после удаления покемона
    localStorage.setItem('pokemons', JSON.stringify(updatedPokemons));
    localStorage.removeItem(`pokemon_${name}_name`);
    localStorage.removeItem(`pokemon_${name}_price`);
    localStorage.removeItem(`pokemon_${name}_img`);
  };

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastPokemon = currentPage * pokemonsPerPage;
  const indexOfFirstPokemon = indexOfLastPokemon - pokemonsPerPage;
  const currentPokemons = filteredPokemons.slice(indexOfFirstPokemon, indexOfLastPokemon);

  const totalPages = Math.ceil(filteredPokemons.length / pokemonsPerPage);

  useEffect(() => {
    localStorage.setItem('pokemons', JSON.stringify(pokemons));
  }, [pokemons]);

  return (
    <div className={`${darkMode ? 'bg-[#181a2a]' : 'bg-white'} ${darkMode ? 'text-white' : 'text-black'}`}>
      <header className={`flex items-center justify-between w-[1340px] m-auto h-[100px] mb-6 ${darkMode ? 'dark-header' : ''}`}>
        <div className="w-[220px]">
          <img src={logo} alt="Pokemon Logo" />
        </div>
        <nav className="flex items-center">
          <ul className={`flex items-center gap-10 text-[#3B3C4A] ${darkMode ? 'text-[#fff]' : 'text-[#3B3C4A]'}`}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/catalog">Catalog</Link>
            </li>
            <li>
              <Link to="/posts">Pokemon-posts</Link>
            </li>
            <li>
              <Link to="/author">Author</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-10">
          <Link to="/basket">
            <img className="w-[65px]" src="/public/basketIcon.svg.png" alt="Basket" />
          </Link>
          <div>
            {localStorage.getItem('name') === null ? (
              <div className="flex">
                <div className="flex pl-8 w-[180px]">
                  <Link to="/login">
                    <img src={logIns} className="w-[60px]" alt="Login" />
                  </Link>
                  <Link to="/signup">
                    <img src={signUps} className="w-[50px] pt-1" alt="Sign Up" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <span>{localStorage.getItem('name')}</span>
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>

          <div className="flex items-center relative">
            <input
              className={`pt-2 pl-2 pb-2 w-[200px] h-[40px] rounded-xl ${darkMode ? 'bg-[#252945] text-white' : 'bg-[#F6F7F8] text-black'}`}
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <img className="absolute top-[13px] right-[10px] h-[20px]" src={search} alt="Search" />
          </div>
        </div>

        <label className="switch">
          <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleDarkMode}
          />
          <span className="slider round"></span>
        </label>
      </header>

      <main className="px-32">
        <div className="relative m-auto w-[1200px]">
          <img src="/public/Image.webp" className='rounded-xl' alt="" />
          <div className="absolute bottom-4 left-5">
            <div className="flex">
              <div className="w-[97px] h-13 rounded-md text-center">
                <img src="/public/pokemon-icon.webp" alt="" />
              </div>
            </div>
            <h2 className="text-4xl w-[720px] text-white leading-10">
              The word "Pokemon" itself denotes a creature with supernatural abilities.
            </h2>
            <div className="mt-6 flex items-center w-[200px] justify-between ">
              <img className="rounded-full w-9" src="https://png.pngtree.com/png-clipart/20230823/original/pngtree-pokemon-game-symbol-pikachu-play-picture-image_8234794.png" alt="" />
              <p className="text-[white] font-medium">Pokemon</p>
              <span className="text-[white] font-normal">
                Hello :D
              </span>
            </div>
          </div>
        </div>
        <h2 className="text-center text-2xl font-semibold my-6">Choose your Pokemon</h2>
        <section className='flex flex-wrap justify-center gap-4'>
          {currentPokemons.map((pokemon) => (
            <div key={pokemon.name} className="w-[400px] h-[600px] bg-[#F6F7F8] p-4 rounded-xl">
              <img className="w-[200px] h-[300px] object-contain mb-4" src={pokemon.img} alt={pokemon.name} />
              <h3 className="text-xl font-bold mb-2">{pokemon.name}</h3>
              <p className="mb-2">Price: ${pokemon.price}</p>
              <button
                onClick={() => handleAddToBasket(pokemon)}
                className="bg-[#0075BE] text-white px-4 py-2 rounded"
              >
                Add to Basket
              </button>
              {userRole === 'admin' && (
                <>
                  <button
                    onClick={() => handleDeletePokemon(pokemon.name)}
                    className="bg-red-500 text-white px-4 py-2 rounded mt-2"
                  >
                    Delete
                  </button>
                  <div>
                    <input
                      className="border p-2 rounded w-full mb-2"
                      type="text"
                      placeholder="New name"
                      onBlur={(e) => handleEditPokemon(pokemon.name, e.target.value, pokemon.price.toString(), pokemon.img)}
                    />
                    <input
                      className="border p-2 rounded w-full mb-2"
                      type="text"
                      placeholder="New price"
                      onBlur={(e) => handleEditPokemon(pokemon.name, pokemon.name, e.target.value, pokemon.img)}
                    />
                    <input
                      className="border p-2 rounded w-full mb-2"
                      type="text"
                      placeholder="New image URL"
                      onBlur={(e) => handleEditPokemon(pokemon.name, pokemon.name, pokemon.price.toString(), e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </section>

        <div className="flex justify-center mt-4">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 mx-1 ${currentPage === page ? 'bg-[#0075BE] text-white' : 'bg-[#F6F7F8] text-black'}`}
            >
              {page}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Catalog;
