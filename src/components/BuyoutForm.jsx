function BuyoutForm() {
  return (
    <section className="buyout">
      <h2>Скупка телефонов</h2>

      <form>
        <input type="text" placeholder="Модель телефона" />

        <input type="text" placeholder="Память" />

        <input type="text" placeholder="Состояние" />

        <input type="tel" placeholder="Ваш номер" />

        <button>Узнать стоимость</button>
      </form>
    </section>
  );
}

export default BuyoutForm;
