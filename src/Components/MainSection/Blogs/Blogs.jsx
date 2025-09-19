import React, { useEffect, useState } from 'react';
import Blog from './Blog/Blog';

const Blogs = ({handleMarked}) => {
    const [blogs, setBlogs] = useState([]);
    useEffect(()=>{{
        fetch('data.json')
        .then((res)=>res.json())
        .then((data)=>setBlogs(data))
    }},[])

    
    return (
        <div className="min-h-screen w-full ">
            <div className="w-full ">
                

                {/* Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                    {/* Left Table */}
                    <div className="lg:col-span-2 bg-white rounded-xl shadow p-4 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-gray-600 border-b">
                                    <th className="pb-3 font-semibold">Items</th>
                                    <th className="pb-3 font-semibold">Current Bid</th>
                                    <th className="pb-3 font-semibold">Time Left</th>
                                    <th className="pb-3 font-semibold">Bid Now</th>
                                </tr>
                            </thead>
                            <tbody className=' justify-between'>
                                {blogs.map((blog) => (
                                    <tr
                                        key={blog.id}
                                        className="border-b hover:bg-gray-50 transition"
                                    >
                                        <td className="flex items-center gap-3 py-4">
                                            <img
                                                src={blog.img}
                                                alt={blog.name}
                                                className="w-20 h-20 object-cover rounded-md"
                                            />
                                            <span className="text-gray-800 font-medium">
                                                {blog.name}
                                            </span>
                                        </td>
                                        <td className="text-gray-700">{blog.bid}</td>
                                        <td className="text-gray-500">{blog.time}</td>
                                        <td>
                                            <button onClick={()=>handleMarked(blog)} className="text-gray-400 hover:text-red-500 transition">
                                                ♥
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    
                </div>
            </div>
        </div>
    );
};

export default Blogs;