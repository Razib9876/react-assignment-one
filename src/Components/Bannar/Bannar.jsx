import React from 'react';

const Bannar = () => {


    return (
        <div className=" h-[400px] w-full bg-[url('public/assets/Banner-min.jpg')] bg-cover bg-left flex items-center ">
            <div className='w-[85%] m-auto'>
                <h1 className='font-semibold text-3xl text-white'>Bid on Unique Items from <br /> Around the World</h1>
                <p className='mt-4 text-white'>Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions</p>
                <button className='text-sm mt-4 bg-white rounded-xl text-black p-1 pl-4 pr-4'>Explore Auctions</button>
            </div>
        </div>
    );
};

export default Bannar;