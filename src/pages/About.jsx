function About() {
  return (
    <section className="page">
      <h1>О компании PhoneMarket</h1>

      <p className="about-text">
        PhoneMarket занимается продажей, обменом и выкупом смартфонов. Мы
        предлагаем только проверенные устройства и честную оценку техники.
      </p>

      <div className="stats">
        <div>
          <h2>5000+</h2>
          <p>Проданных устройств</p>
        </div>

        <div>
          <h2>3000+</h2>
          <p>Выкупленных телефонов</p>
        </div>

        <div>
          <h2>5+</h2>
          <p>Лет опыта</p>
        </div>

        <div>
          <h2>98%</h2>
          <p>Довольных клиентов</p>
        </div>
      </div>

      <section className="about-section">
        <h2>Почему выбирают нас?</h2>

        <ul>
          <li>Быстрая оценка телефона</li>
          <li>Лучшие цены в Бишкеке</li>
          <li>Гарантия на устройства</li>
          <li>Проверка техники перед продажей</li>
          <li>Безопасные сделки</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Как проходит выкуп?</h2>

        <div className="steps">
          <div>
            <h3>1</h3>
            <p>Оставляете заявку</p>
          </div>

          <div>
            <h3>2</h3>
            <p>Получаете оценку</p>
          </div>

          <div>
            <h3>3</h3>
            <p>Проверяем устройство</p>
          </div>

          <div>
            <h3>4</h3>
            <p>Получаете деньги</p>
          </div>
        </div>
      </section>
    </section>
  );
}

export default About;
