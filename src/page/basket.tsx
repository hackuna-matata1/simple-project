import React, { useState, useEffect } from 'react';
import "../index.css";
import logo from "/public/Pokemon_logo.svg.png";
import { Link } from "react-router-dom";
import logIns from '../../public/LogIn-Icon.webp'
import signUps from '../../public/signIn-Icon.png'
import { useNavigate } from 'react-router-dom';
import "../features/post/api/Basket.css"
const Basket: React.FC = () => {
    const [basket, setBasket] = useState<any[]>(JSON.parse(localStorage.getItem('basket') || '[]'));
    const [totalPrice, setTotalPrice] = useState<number>(0);

    const nav = useNavigate();
  

    const handleLogout = () => {
      localStorage.removeItem('name');
      nav('/login');
    };

    useEffect(() => {
        calculateTotalPrice();
    }, [basket]);

    const calculateTotalPrice = () => {
        let total = 0;
        basket.forEach((item) => {
            total += item.price * item.quantity;
        });
        setTotalPrice(total);
    }

    const handleAddToBasket = (item: any) => {
        const existingItem = basket.find((basketItem) => basketItem.name === item.name);
        if (existingItem) {
            const updatedBasket = basket.map((basketItem) =>
                basketItem.name === item.name ? { ...basketItem, quantity: basketItem.quantity + 1 } : basketItem
            );
            setBasket(updatedBasket);
            localStorage.setItem('basket', JSON.stringify(updatedBasket));
        } else {
            const updatedBasket = [...basket, { ...item, quantity: 1 }];
            setBasket(updatedBasket);
            localStorage.setItem('basket', JSON.stringify(updatedBasket));
        }
    };

    const handleRemoveFromBasket = (index: number) => {
        const updatedBasket = [...basket];
        const updatedItem = { ...updatedBasket[index] };
        updatedItem.quantity -= 1;
        if (updatedItem.quantity === 0) {
            updatedBasket.splice(index, 1);
        } else {
            updatedBasket[index] = updatedItem;
        }
        setBasket(updatedBasket);
        localStorage.setItem('basket', JSON.stringify(updatedBasket));
    };

    const handleBuyAll = () => {
        localStorage.removeItem('basket');
        setBasket([]);
        alert("Все товары успешно куплены!");
    };

    return (
        <div>
            <header className="flex items-center justify-between w-[1340px] m-auto h-[100px] mb-6">
                <div className="w-[220px]">
                    <img src={logo} alt="" />
                </div>
                <nav className="flex items-center">
                    <ul className="flex items-center gap-10 text-[#3B3C4A]">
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

                <div className="flex items-center">
                    <Link to="/basket">
                        <img className="w-[65px]" src="/public/basketIcon.svg.png" alt="" />
                    </Link>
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

                    
                </div>
            </header>

            <div className="basket-container">
                <h1 className="m-auto w-[1216px] text-[30px]">Basket</h1>
                <div className="w-[1216px] m-auto mt-6">
                    {basket.length === 0 ? (
                        <p>No items in the basket</p>
                    ) : (
                        <div className="basket-list">
                            <div className="w-[1216px] h-[300px] flex gap-5">
                                {basket.map((item: any, index: number) => (
                                    <div key={index} className="basket-item">
                                        <img src={item.img} alt={item.name} />
                                        <p>{item.name}</p>
                                        <p>Price: ${item.price}</p>
                                        <p>Quantity: {item.quantity}</p>
                                        <div className='quantity'>
                                            <button className='plus' onClick={() => handleAddToBasket(item)}>+</button>
                                            <button className='minus' onClick={() => handleRemoveFromBasket(index)}>-</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <p className='totalPrice'>Total Price: ${totalPrice}</p>
                                <button className='all-buy' onClick={handleBuyAll}>All Buy</button>
                            </div>
                        </div>
                    )}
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
                    <div className="w-[392px] h-[254px] rounded-xl p-8 flex flex-col gap-[30px] text-center">
                        <div className="flex flex-col gap-2">
                            <h3>Weekly Pokemon info.</h3>
                            <p>Receive Pokemon articles and news in your inbox weekly</p>
                        </div>
                        <form className="flex flex-col gap-4">
                            <input
                                className="pt-[14px] pr-5 pb-[13px] pl-6 border-[1px] rounded-full m-auto"
                                type="text"
                                placeholder="Your Email"
                            />
                            <button className="bg-[#024E82] text-[#fff] py-[14px] px-[26px] rounded-full">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
                <div className="w-[1216px] m-auto pt-16">
                    <hr />
                    <div className="py-[30px]">
                        <p className="text-[#696A75] text-center">
                            Copyright © .All rights reserved by DaisyCon.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Basket;
