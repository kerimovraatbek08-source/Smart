import { Link } from "react-router-dom";
function Header() {
  return (
    <header className="header">
      <div className="logo">
        Phone<span>Market</span>
      </div>

      <nav>
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/buyout">Скупка</Link>
        <Link to="/about">О нас</Link>
        <Link to="/contacts">Контакты</Link>
      </nav>

      <button className="header-btn">Оценить телефон</button>
    </header>
  );
}

export default Header;
