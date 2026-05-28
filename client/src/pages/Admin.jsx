import { useState } from "react";
import axios from "axios";

export default function Admin(){

    const [name,setName] = useState("");
    const [price,setPrice] = useState("");
    const [description,setDescription] = useState("");
    const [image,setImage] = useState("");

    const addProduct = async()=>{

        await axios.post(
            "http://localhost:5000/api/products",
            {
                name,
                price,
                description,
                image
            }
        );

        alert("Товар добавлен");

    };

    return(
        <div className="max-w-3xl mx-auto p-8">

            <h1 className="text-5xl mb-10">
                Админ панель
            </h1>

            <div className="space-y-5">

                <input
                    placeholder="Название"
                    className="w-full p-4 bg-zinc-900 rounded-xl"
                    onChange={(e)=>setName(e.target.value)}
                />

                <input
                    placeholder="Цена"
                    className="w-full p-4 bg-zinc-900 rounded-xl"
                    onChange={(e)=>setPrice(e.target.value)}
                />

                <textarea
                    placeholder="Описание"
                    className="w-full p-4 bg-zinc-900 rounded-xl"
                    onChange={(e)=>setDescription(e.target.value)}
                />

                <input
                    placeholder="Ссылка на фото"
                    className="w-full p-4 bg-zinc-900 rounded-xl"
                    onChange={(e)=>setImage(e.target.value)}
                />

                <button
                    onClick={addProduct}
                    className="bg-primary px-8 py-4 rounded-xl"
                >
                    Добавить товар
                </button>

            </div>

        </div>
    )
}