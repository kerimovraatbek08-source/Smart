import { Link } from "react-router-dom";

export default function Navbar(){
    return(
        <nav className="bg-zinc-950 border-b border-zinc-800">

            <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

                <h1 className="text-3xl font-bold text-primary">
                    Smart Лавка
                </h1>

                <div className="flex gap-6">

                    <Link to="/">Главная</Link>

                    <Link to="/catalog">
                        Каталог
                    </Link>

                    <Link to="/contacts">
                        Контакты
                    </Link>

                    <Link to="/login">
                        Админ
                    </Link>

                </div>

            </div>

        </nav>
    )
}