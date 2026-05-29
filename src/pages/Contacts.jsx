function Contacts() {
  return (
    <section className="page">
      <h1>Контакты</h1>

      <div className="contact-grid">
        <div className="contact-card">
          <h2>Телефон</h2>
          <p>+996 700 123 456</p>
        </div>

        <div className="contact-card">
          <h2>WhatsApp</h2>
          <p>+996 700 123 456</p>
        </div>

        <div className="contact-card">
          <h2>Telegram</h2>
          <p>@phonemarket</p>
        </div>

        <div className="contact-card">
          <h2>Адрес</h2>
          <p>г. Бишкек</p>
        </div>
      </div>

      <div className="working-hours">
        <h2>Режим работы</h2>

        <p>Понедельник - Пятница: 09:00 - 20:00</p>
        <p>Суббота: 10:00 - 19:00</p>
        <p>Воскресенье: 10:00 - 18:00</p>
      </div>

      <div className="contact-form">
        <h2>Связаться с нами</h2>

        <input type="text" placeholder="Ваше имя" />

        <input type="tel" placeholder="Телефон" />

        <textarea placeholder="Сообщение"></textarea>

        <button>Отправить</button>
      </div>
    </section>
  );
}

export default Contacts;
