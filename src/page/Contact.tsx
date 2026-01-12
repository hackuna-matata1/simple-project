import "../index.css";
import logo from "/public/Pokemon_logo.svg.png";
import mail from "../assets/icons/mail.svg";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import logIns from '../../public/LogIn-Icon.webp'
import signUps from '../../public/signIn-Icon.png'

export const Contact = () => {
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
      <div
        className={`max-w-lg mx-auto p-6 ${
          darkMode ? "bg-[#242535]" : " bg-gray-100"
        } rounded-lg shadow-md`}
      >
        <h1 className="text-3xl font-bold text-center mb-6">Контакты</h1>
        <ul className="mb-6">
          <li className="mb-2">Email: example@example.com</li>
          <li className="mb-2">Телефон: +1234567890</li>
          <li>Адрес: Улица, Город, Страна</li>
        </ul>
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Социальные сети</h2>
          <ul>
            <li>
              <a
                target="_blank"
                href="https://web.telegram.org/k/#-1165728905"
                className=" hover:underline"
              >
                Telegram channel
              </a>
            </li>
            <li>
              <a
                target="_blank"
                href="https://steamcommunity.com/profiles/76561199030039922/"
                className="hover:underline"
              >
                Steam
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">Личный сайт</h2>
          <a
            target="_blank"
            href=""
            className="text-blue-600 hover:underline"
          >
            я хз что сюда ставить 
          </a>
        </div>
      </div>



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
  );
};

export default Contact;
