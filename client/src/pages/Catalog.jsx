import { useEffect,useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Catalog(){

    const [products,setProducts] = useState([]);

    const fetchProducts = async()=>{

        const res = await axios.get(
            "http://localhost:5000/api/products"
        );

        setProducts(res.data);

    };

    useEffect(()=>{
        fetchProducts();
    },[]);

    const deleteProduct = async(id)=>{

        await axios.delete(
            `http://localhost:5000/api/products/${id}`
        );

        fetchProducts();
    };

    return(
        <>
            <Navbar />

            <div className="max-w-7xl mx-auto p-8">

                <h1 className="text-5xl mb-10">
                    Каталог
                </h1>

                <div className="grid md:grid-cols-3 gap-8">

                    {products.map((item)=>(

                        <div
                            key={item._id}
                            className="bg-zinc-900 rounded-2xl overflow-hidden"
                        >

                            <img
                                src={item.image}
                                className="w-full h-72 object-cover"
                            />

                            <div className="p-5">

                                <h2 className="text-2xl font-bold">
                                    {item.name}
                                </h2>

                                <p className="text-primary text-3xl mt-3">
                                    ${item.price}
                                </p>

                                <p className="text-gray-400 mt-4">
                                    {item.description}
                                </p>

                                <div className="flex gap-3 mt-6">

                                    <a
                                        href="https://wa.me/996700000000"
                                        target="_blank"
                                        className="bg-green-500 px-5 py-3 rounded-xl"
                                    >
                                        WhatsApp
                                    </a>

                                    <a
                                        href="https://t.me/username"
                                        target="_blank"
                                        className="bg-sky-500 px-5 py-3 rounded-xl"
                                    >
                                        Telegram
                                    </a>

                                </div>

                                <button
                                    onClick={()=>deleteProduct(item._id)}
                                    className="bg-red-500 px-5 py-3 rounded-xl mt-5 w-full"
                                >
                                    Удалить
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

            <Footer />
        </>
    )
}