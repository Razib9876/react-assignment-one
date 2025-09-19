
import { useState } from 'react'
import './App.css'
import Bannar from './Components/Bannar/Bannar'

import Blogs from './Components/MainSection/Blogs/Blogs'
import MainSectionHeading from './Components/MainSection/MainSectionHeading'

import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'

function App() {
  const [marked, setMarked] = useState([])
  const [price, setPrice] = useState(0)

  const handleMarked = (blog) => {
    setMarked([...marked, blog])
    totalPrice(blog.bid)
  }

  console.log(marked)

  const totalPrice = (bid) => {
    setPrice(price + bid)
  }


  const handleRemove = (id, bid) => {
    setMarked(marked.filter(item => item.id !== id));
    setPrice(price - bid);
  };


  return (
    <>
      <Navbar></Navbar>
      <Bannar></Bannar>
      <div className='w-[85%] m-auto'>
        <MainSectionHeading></MainSectionHeading>
      </div>



      <div className='flex m-auto w-[85%] gap-2'>
        <div className='w-[70%] text-center' ><Blogs handleMarked={handleMarked}></Blogs></div>
        <div className='w-[30%] text-center'>
          <div>
            <div className="bg-white w-full rounded-xl shadow p-6 flex flex-col justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                <span className="text-blue-600">♥</span> Favorite Items
              </h2>

              <div>
                {
                  marked.map((marked) =>
                    <div key={marked.id} marked={marked}>
                      <div className='flex '>
                        <div className='w-[25%] mb-2  mr-5 '>
                          <img className='w-20 h-20 object-cover rounded-md'
                            src={marked.img} />
                        </div>

                        <div className='w-[70%] text-left '>
                          <div><h3 className='text-left font-semibold'>{marked.name}</h3></div>
                          <div className='flex gap-6 '>
                            <p className=''>{marked.bid}</p>
                            <p>{marked.time}</p>
                            <button
                              onClick={() => handleRemove(marked.id, marked.bid)}
                              className="text-red-500 hover:text-red-700 ml-2 font-bold"
                            >
                              ✕
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>)
                }
              </div>

              <div className="mt-6 pt-4 border-t flex justify-between font-semibold text-gray-800">
                <span>Total Amount:</span>
                <span>${price}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className='mt-10 text-center  m-auto bg-white'>
        <div className='w-[85%] text-center m-auto '>
          <Footer></Footer>
        </div>
      </div>
    </>
  )
}

export default App
