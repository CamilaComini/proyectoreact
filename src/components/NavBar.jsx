<<<<<<< HEAD
import { Link } from "react-router-dom";
=======
>>>>>>> 4231852ffa66e601526fec44df481a8dd595213e
import logo from "../assets/logopuntolan.ico";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
<<<<<<< HEAD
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
=======
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "black",
        color: "white",
      }}
    >
      <img src={logo} alt="Puntolan" style={{ height: "50px" }} />

      <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
        <li>Inicio</li>
        <li>Productos</li>
        <li>Contacto</li>
>>>>>>> 4231852ffa66e601526fec44df481a8dd595213e
      </ul>

      <CartWidget />
    </nav>
  );
}

<<<<<<< HEAD
export default NavBar;
=======
export default NavBar;
>>>>>>> 4231852ffa66e601526fec44df481a8dd595213e
