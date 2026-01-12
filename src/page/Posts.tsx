import "../index.css";
import logo from "/public/Pokemon_logo.svg.png";
import mail from "../assets/icons/mail.svg";
import { useState } from "react";
import PagesPost from "/public/Image-Pika1.jpg";
import PagesPost1 from "/public/Image-Pika2.jpg";
import { Link } from "react-router-dom";

import { useNavigate } from 'react-router-dom';
import logIns from '../../public/LogIn-Icon.webp'
import signUps from '../../public/signIn-Icon.png'

export const Posts = () => {
  const [darkMode, setDarkMode] = useState(false);

  const nav = useNavigate();
  
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = () => {
    localStorage.removeItem('name');
    nav('/login');
  };


  return (
    <div>
      <div
        className={`${darkMode ? "bg-[#181a2a]" : "bg-white"} ${
          darkMode ? "text-white" : "text-black"
        }`}
      >
        <header
          className={`flex items-center justify-between w-[1340px] m-auto h-[100px] mb-6 ${
            darkMode ? "dark-header" : ""
          }`}
        >
          <div className="w-[220px]">
            <img src={logo} alt="" />
          </div>
          <nav className="flex items-center">
            <ul
              className={`flex items-center gap-10 text-[#3B3C4A]${
                darkMode ? "text-[#fff]" : "text-[#3B3C4A]"
              }`}
            >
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
                <Link to="/contact">Contact</Link>{" "}
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-10">
              <Link to="/basket"><img className="w-[65px]" src="/public/basketIcon.svg.png" alt="" /></Link>
            <div>
            {localStorage.getItem("name") === null ? (
                <div className="flex">
                  <div className="flex pl-8 w-[180px]">
                    <Link to="/login"><img src={logIns} className="w-[60px]" alt="Login" /></Link>
                    <Link to="/signup"><img src={signUps} className="w-[50px] pt-1" alt="Sign Up" /></Link>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <span>{localStorage.getItem("name")}</span>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={toggleDarkMode}
              />
              <span className="slider round"></span>
            </label>
          </div>
        </header>
        <main>
          <div className="container w-[800px]  m-auto mt-8">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-4">
                  <div className="w-[97px] h-9 rounded-md text-center">
                    <img src="/public/pokemon-icon.webp" alt="" />
                  </div>
                  <h1 className="font-bold text-3xl">
                  Pokemon: Journey through the World of Living Legends
                  </h1>
                </div>
                <div className="mt-6 flex items-center w-[120px] justify-between ">
                  <img className="rounded-full w-9" src="https://png.pngtree.com/png-clipart/20230823/original/pngtree-pokemon-game-symbol-pikachu-play-picture-image_8234794.png" alt="" />
                  <p className={`text-[black] font-medium ${
                darkMode ? "text-[white]" : "bg-white "
                } `} >Pokemon</p>
                  
                </div>
              </div>
              <img className="rounded-xl" src={PagesPost} alt="" />
              <div className="page">
                <p className="text-xl font-normal">
                The world of Pokemon is full of amazing creatures and incredible adventures. 
                Each trainer, starting his journey, strives not only to catch as many Pokemon 
                as possible, but also to become a true master, winning the respect and recognition 
                of other trainers. Today we will go on an amazing journey through this world, where 
                new discoveries await us with every step.
                </p>
                <br></br>
                <br></br>
                <p className="text-xl font-normal">
                  Legends say that the Pokémon world was created by three powerful creatures: 
                  Arceus, the Ancient Pokémon that controls time and space, Dialga and Palkia. 
                  These legendary Pokémon laid the foundations of our world and gave it diverse 
                  and unique types of Pokémon.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="font-semibold text-2xl">
                  Trainer's first steps
                </h1>
                <div className="page">
                  <p className="text-xl font-normal">
                    Each trainer begins his journey by choosing his first Pokemon. 
                    This is usually one of the three starting Pokemon: Grass, Fire, or Water. 
                    This choice often determines a coach's initial strategy and style of play.
                  </p>
                  <br></br>
                  <br></br>
                  <p className="text-xl font-normal">
                  In the world of Pokémon, trainers compete with each other to improve their 
                  skills and strengthen their teams. Battles take place in special arenas, where each 
                  trainer must demonstrate his skills and strategic thinking. Victory in a battle brings 
                  the trainer not only recognition, but also valuable prizes such as badges and rare items.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="font-semibold text-2xl">Legendary Pokemon</h1>
                <div className="page">
                  <p className="text-xl font-normal">
                    Throughout the journey, trainers strive to find and catch legendary Pokémon. 
                    These creatures have incredible strength and unique abilities. Legendary Pokémon such as Mew, 
                    Lugia, Raikou and many others are the object of admiration and respect among all trainers.
                    <br /> <br /> Friendship and cooperation
                    It's important to remember that the world of Pokemon is not just about battles and competition. 
                    Friendship and cooperation are of great importance here. Many coaches form teams and communities 
                    to overcome difficulties together and reach new heights.
                  </p>
                </div>
              </div>
              <img className="rounded-xl" src={PagesPost1} alt="" />
              <div className="flex flex-col gap-4">
                <h1 className="font-semibold text-2xl">
                  Ancient Ruins and Legends
                </h1>
                <div className="page">
                  <p className="text-xl font-normal">
                    In many regions, you can find ancient ruins and temples where powerful Pokémon were once worshiped. 
                    For example, the Alpha Ruins in Johto, where, according to legend, the mysterious Unkuns (Announs) lived. 
                    These ruins are full of mysteries and puzzles, by solving which you can touch the ancient secrets of the Pokemon world.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="font-semibold text-2xl">
                  Evolution and Mega-Evolution
                </h1>
                <div className="page">
                  <p className="text-xl font-normal">
                  The evolution of Pokemon is one of the most exciting topics. Every trainer dreams of seeing their Pokémon evolve into a stronger and more powerful form. 
                  However, there is a more powerful form - Mega Evolution. With the help of a Mega Stone and a strong bond between trainer and Pokémon, 
                  a temporary but incredibly powerful transformation can be achieved. Mega Evolution unlocks new abilities and powers, making battles even more exciting.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="font-semibold text-2xl">
                  Mysterious Platforms and Dimensional Rifts
                </h1>
                <div className="page">
                  <p className="text-xl font-normal">
                  In some regions, there are strange platforms and dimensional rifts that can transport trainers and their Pokémon to other dimensions. 
                  For example, in the Alola region you can find ultra-beam Pokemon that came from other worlds through ultra-wormholes. 
                  These creatures have unique abilities and are rare and valuable trophies for any trainer.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="font-semibold text-2xl">Myths about Ghost Pokemon</h1>
                <div className="page">
                  <p className="text-xl font-normal">
                  Ghost Pokémon have always been of particular interest to trainers and researchers. Legends tell of Pokémon such as Gangar, 
                  Spiritum, and Chandelure, which can enter the human world and cause fear and awe. Some of these Pokémon are associated with 
                  ancient curses and mystical phenomena. Researching ghost Pokémon can reveal the secrets of the afterlife and understand the 
                  nature of their power.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="font-semibold text-2xl">Conclusion:</h1>
                <div className="page">
                  <p className="text-xl font-normal">
                    The world of Pokemon is full of secrets and mysteries that await their explorers. Each new discovery brings not only joy 
                    and satisfaction, but also new questions that require answers. Travel, explore and discover the amazing world of Pokemon, 
                    where every step leads to new discoveries and adventures. May your desire for knowledge and adventure never fade, and may 
                    your journey be filled with incredible stories and unforgettable moments!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>


        <footer>
          <div className="w-[1216px] m-auto pt-16 flex justify-between">
            <div className="w-[289px] h-[236px] flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h5 className="font-semibold text-base">About</h5>
                <p className="text-[#696A75] font-normal">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-semibold">
                  Email :
                  <span className="font-normal"> info@jstemplate.net</span>
                </p>
                <p className="font-semibold">
                  Phone :<span className="font-normal"> 880 123 456 789</span>
                </p>
              </div>
            </div>
            <div className="flex gap-20">
              <div className="flex flex-col gap-6">
                <h5 className="font-semibold text-base">Quick Link</h5>
                <ul className="flex flex-col gap-2">
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Home</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">About</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Catalog</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Archived</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Author</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Contact</a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6">
                <h5 className="font-semibold text-base">Category</h5>
                <ul className="flex flex-col gap-2">
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Pokemon Lifestyle</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Pokemon</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Journey</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Pokemon Sheet</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Strong Pokemon</a>
                  </li>
                  <li className="duration-100 hover:opacity-90">
                    <a href="#">Types of Pokemon</a>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className={`w-[392px] h-[254px] ${
                darkMode ? "bg-[#242535]" : "border-[#DCDDDF] "
              } rounded-xl p-8 flex flex-col gap-[30px] text-center `}
            >
              <div className="flex flex-col gap-2">
              <h3>Weekly Pokemon info.</h3>
              <p>Receive Pokemon articles and offers by email</p>
              </div>
              <div className="w-[320px] flex flex-col gap-2">
                <div
                  className={` h-12 flex items-center border-[1px] rounded-md ${
                    darkMode ? "bg-[#242535]" : "border-[#DCDDDF] "
                  } p-[12px] gap-[10px]`}
                >
                  <div className="w-[320px] h-12 relative flex justify-center items-center">
                    <input
                      className="w-[300px] h-12 p-5 input"
                      type="text"
                      placeholder="Your Email"
                    />
                    <button className="absolute right-1">
                      <img src={mail} alt="" />
                    </button>
                  </div>
                  <img
                    className="cursor-pointer"
                    src="../public/mail.svg"
                    alt=""
                  />
                </div>
                <button className="w-[320px] h-12 rounded-md p-3 bg-[#4B6BFB] text-white duration-200 hover:scale-110">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
