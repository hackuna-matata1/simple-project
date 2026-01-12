import logo from "/public/Pokemon_logo.svg.png";
import mail from "../assets/icons/mail.svg";
import { useState } from "react";
import FacebookIcon from "/public/Facebook.svg";
import TwitterIcon from "/public/Twitter.svg";
import InstagramIcon from "/public/Instagram.svg";
import YoutubeIcon from "/public/Youtube.svg";
import "../index.css";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import logIns from '../../public/LogIn-Icon.webp'
import signUps from '../../public/signIn-Icon.png'

export const Author = () => {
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
                <Link to="/contact">Contact</Link>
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
          <div className={`w-[1216px] h-[360px] bg-gray-100 m-auto flex justify-between rounded-xl ${
                    darkMode ? "bg-[black]" : "border-[#DCDDDF] "
                  } rounded-lg shadow-md}`}>
            <div className="w-[668px] h-[248px] m-auto flex flex-col gap-4">
              <div className="flex items-center gap-4 justify-center">
                <div> 
                  <div className="flex gap-4">
                    <img src="/public/pika-icons.png" className="w-8" alt="" />
                    <p className="text-xl font-medium text-center pt-2">
                      Pokemon
                    </p>
                  </div>
                  
                  <span className="text-sm font-normal">
                    Collaborator & Editor
                  </span>
                </div>
              </div>
              <h1 className="m-auto text-[20px]">Pika-pika, friends!</h1>
              <p className="text-lg font-normal text-center">
              I, Pikachu, am glad to welcome you to our wonderful world of Pokemon! Here every day is filled with adventures, new friends and exciting battles. <br /> 
              May your journey be as bright as lightning and joyful as our laughter. Don't forget to be friends, help each other and enjoy every moment!
              <br /> Pika-pika, forward to new achievements!
              </p>
              <div className="flex gap-2 justify-center">
                <img src={FacebookIcon} alt="" />
                <img src={TwitterIcon} alt="" />
                <img src={InstagramIcon} alt="" />
                <img src={YoutubeIcon} alt="" />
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
