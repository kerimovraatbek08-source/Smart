import phones from "../data/phones";

function Products() {
  return (
    <section className="products">
      <h2>Популярные модели</h2>

      <div className="grid">
        {phones.map((phone) => (
          <div className="card" key={phone.id}>
            <img src={phone.image} alt="" />

            <h3>{phone.name}</h3>

            <p>{phone.price}</p>

            <button>Купить</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
