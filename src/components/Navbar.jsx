import { Link } from "react-router";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          Fake Store
        </Link>

        <Link to="/products/new" className="navbar-link">
          + Add product
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
