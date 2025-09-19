import React from 'react';
import { IoNotificationsOutline } from "react-icons/io5";

const Navbar = () => {
    return (
        <div className='flex text-center justify-between bg-white  p-2 g'>
            <div className='w-[30%]'>
                <h1 className=' font-bold text-2xl'>
                    <span className="text-xl font-semibold" style={{ color: '#003EA4'}}>Auctions</span>
                    <span style={{ color: '#FFD337' }}>Gallary</span>
                </h1>
            </div>

            <div className=' flex justify-around w-[40%] gap-auto'>
                <button className=' hover:cursor-pointer'>Home</button>
                <button className=' hover:cursor-pointer'>Auctions</button>
                <button className=' hover:cursor-pointer'>Categories</button>
                <button className=' hover:cursor-pointer'>How to Works</button>
            </div>

            <div className='w-[30%] text-center flex gap-4 justify-center '>
                <button className='flex items-center size-10 hover:cursor-pointer bg-[#EBF0F5] rounded-full'><IoNotificationsOutline className='w-8 h-8 pl-2 items-center'/></button>
                <button><img className='w-10 h-10 items-center rounded-full object-cover hover:cursor-pointer' src="https://i.ibb.co.com/FQ6By2Q/photo-1568602471122-7832951cc4c5.jpg" alt="photo-1568602471122-7832951cc4c5" border="0"/></button>
            </div>
        </div>
    );
};

export default Navbar;