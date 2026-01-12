import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logIn } from '../features/auth';
import logo from '/public/Pokemon_logo.svg.png';
import search from '../assets/icons/search-outline.svg';
import mail from '../assets/icons/mail.svg';
import logIns from '../../public/LogIn-Icon.webp';
import signUps from '../../public/signIn-Icon.png';
import "../features/post/api/LoginRegister.css"
export const SignInPage = () => {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const adminUserName = 'admin';
    const adminPassword = 'admin123';

    if (userName === adminUserName && password === adminPassword) {
      localStorage.setItem('name', userName);
      localStorage.setItem('role', 'admin'); // Save the role
      nav('/'); // Redirect to home or admin page
    } else {
      logIn(userName, password);
      localStorage.setItem('name', userName);
      localStorage.setItem('role', 'user'); // Save the role
      nav('/');
    }
  };

  return (
    <div className={`${darkMode ? 'bg-[#181a2a]' : 'bg-white'} ${darkMode ? 'text-white' : 'text-black'}`}>
      <header className={`flex items-center justify-between w-[1340px] m-auto h-[100px] mb-6 ${darkMode ? 'dark-header' : ''}`}>
        <div className="w-[220px]">
          <img src={logo} alt="" />
        </div>
        <nav className="flex items-center">
          <ul className={`flex items-center gap-10 text-[#3B3C4A] ${darkMode ? 'text-[#fff]' : 'text-[#3B3C4A]'}`}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/catalog">Catalog</Link></li>
            <li><Link to="/posts">Posts</Link></li>
            <li><Link to="/author">Author</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="flex items-center gap-10">
          <Link to="/basket"><img className="w-[65px]" src="/public/basketIcon.svg.png" alt="" /></Link>
          <div>
            {localStorage.getItem('name') ? (
              <div className="dropDown">
                {localStorage.getItem('name')}
                <button onClick={() => {
                  localStorage.removeItem('name');
                  localStorage.removeItem('role'); // Clear the role on logout
                  nav('/login');
                }}>Logout</button>
              </div>
            ) : (
              <div className="flex gap-10">
                <div className="flex">
                  <div className="flex pl-8 w-[180px]">
                    <a href="/login"><img src={logIns} className="w-[60px]" alt="Login Icon" /></a>
                    <a href="/signup"><img src={signUps} className="w-[50px] pt-1" alt="Signup Icon" /></a>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center relative">
            <input className={`pt-2 pl-2 pb-2 pr-5 ${darkMode ? 'bg-[#242535]' : 'bg-[#F4F4F5]'}`} type="text" placeholder="Search" />
            <button className="absolute right-1"><img src={search} alt="Search Icon" /></button>
          </div>
          <label className="switch">
            <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} />
            <span className="slider round"></span>
          </label>
        </div>
      </header>
      <div className='LoginContainer'>
        <form className='LoginBox' onSubmit={handleLogin}>
          <img src="/public/pokemon-go-logo.png" alt="" />
          <div className='LoginUsername'>
             <label htmlFor="userName" className='Label_Name'>Name:</label>
            <input value={userName} placeholder="Name" className='LoginInput_User' onChange={(e) => setUserName(e.target.value)} type="text" id="userName" />
          </div>
          <div className='LoginPassword'>
            <label htmlFor="password" className='Label_Password'>Password:</label>
            <input value={password} placeholder="Password" className='LoginInput_Password' onChange={(e) => setPassword(e.target.value)} type="password" id="password" />
          </div>
          <button type="submit" className='LoginButton'>Login</button>
      </form>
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
                  <div className="w-[320px] h-12 relative flex items-center">
                    <img src={mail} className="absolute" alt="mail-icon" />
                    <input
                      className={`w-[320px] pl-[40px] h-12  ${
                        darkMode ? "bg-[#242535]" : ""
                      }`}
                      placeholder="Your email address"
                      type="email"
                      name="email"
                      id=""
                    />
                  </div>
                </div>
                <button className="w-[320px] h-12 bg-[#0B0A0A] rounded-md text-white">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </footer>
    </div>
  );
};
