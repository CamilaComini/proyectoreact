import { Link } from "react-router-dom";
import logo from "../assets/logopuntolan.ico";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
       <nav>
      <Link to="/">
        <img src={logo} alt="Puntolan" style={{ height: "50px" }} />
      </Link>

      <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
        <li>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Inicio
          </Link>
        </li>

        <li>
          <Link
            to="/category/notebooks"
            style={{ color: "white", textDecoration: "none" }}
          >
            Notebooks
          </Link>
        </li>

        <li>
          <Link
            to="/category/celulares"
            style={{ color: "white", textDecoration: "none" }}
          >
            Celulares
          </Link>
        </li>
      </ul>

      <CartWidget />
    </nav>
  );
}

export default NavBar;
