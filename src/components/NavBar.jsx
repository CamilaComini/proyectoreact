import logo from "../assets/logopuntolan.ico";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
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
      </ul>

      <CartWidget />
    </nav>
  );
}

export default NavBar;