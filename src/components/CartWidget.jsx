import carrito from "../assets/cart.ico";

function CartWidget() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
       <img 
        src={carrito} 
        alt="carrito" 
        style={{ width: "28px", height: "28px" }}
      />
      <span
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "2px 6px",
          borderRadius: "50%",
          fontSize: "12px"
        }}
      >
        3
      </span>
    </div>
  );
}

export default CartWidget;