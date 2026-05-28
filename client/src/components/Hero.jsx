export default function Hero(){
    return(
        <section className="min-h-screen flex items-center">

            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-6">

                <div>

                    <h1 className="text-6xl font-bold leading-tight">

                        Скупка и продажа

                        <span className="text-primary block">
          iPhone
        </span>

                        и гаджетов

                    </h1>

                    <p className="text-gray-400 mt-6 text-lg">
                        Apple техника по лучшим ценам
                    </p>

                    <button className="bg-primary px-8 py-4 rounded-xl mt-8">
                        Смотреть каталог
                    </button>

                </div>

                <img
                    src="/hero.png"
                    className="w-full"
                />

            </div>

        </section>
    )
}