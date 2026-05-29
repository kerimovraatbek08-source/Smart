function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>
          ПРОДАЖА И СКУПКА
          <span> iPHONE</span>
        </h1>

        <p>Покупаем и продаём iPhone по лучшим ценам в Бишкеке.</p>

        <div className="buttons">
          <button>Продать телефон</button>
          <button className="outline">Смотреть каталог</button>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd"
          alt=""
        />
      </div>
    </section>
  );
}

export default Hero;
