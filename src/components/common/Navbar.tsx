import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="/" className="logo">
          <div className="logo-symbol">
            <span className="logo-shape logo-shape-one"></span>
            <span className="logo-shape logo-shape-two"></span>
            <span className="logo-shape logo-shape-three"></span>
          </div>

          <span className="logo-text">IT SERVICES INDIA</span>
        </a>

        <nav className="nav-menu">
          <a href="#">
            SERVICES
            <span className="arrow">⌄</span>
          </a>

          <a href="#">
            INDUSTRIES
            <span className="arrow">⌄</span>
          </a>

          <a href="#">
            HIRE
            <span className="arrow">⌄</span>
          </a>

          <a href="#">
            TECHNOLOGIES
            <span className="arrow">⌄</span>
          </a>

          <a href="#">
            COMPANY
            <span className="arrow">⌄</span>
          </a>
        </nav>

        <a href="#" className="talk-button">
          LET'S TALK
        </a>

        <button className="mobile-menu" type="button">
          ☰
        </button>
      </div>
    </header>
  );
};

export default Navbar;