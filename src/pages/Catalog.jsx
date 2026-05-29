import phones from "../data/phones";

function Catalog() {
  return (
    <section className="page">
      <h1>Каталог телефонов</h1>

      <div className="grid">
        {phones.map((phone) => (
          <div className="card" key={phone.id}>
            <img src={phone.image} alt="" />
            <h3>{phone.name}</h3>
            <p>{phone.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Catalog;
