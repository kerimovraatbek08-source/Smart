import { useState } from "react";
import axios from "axios";

export default function Login(){

    const [login,setLogin] = useState("");
    const [password,setPassword] = useState("");

    const handleLogin = async()=>{

        const res = await axios.post(
            "http://localhost:5000/api/auth/login",
            {
                login,
                password
            }
        );

        localStorage.setItem(
            "token",
            res.data.token
        );

        window.location="/admin";
    };

    return(
        <div className="min-h-screen flex items-center justify-center">

            <div className="bg-zinc-900 p-10 rounded-2xl w-[400px]">

                <h1 className="text-4xl text-primary mb-8">
                    Admin Login
                </h1>

                <input
                    placeholder="Login"
                    className="w-full p-4 bg-black rounded-xl mb-4"
                    onChange={(e)=>setLogin(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-4 bg-black rounded-xl mb-6"
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-primary py-4 rounded-xl"
                >
                    Войти
                </button>

            </div>

        </div>
    )
}