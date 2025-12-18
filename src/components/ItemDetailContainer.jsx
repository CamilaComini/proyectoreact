import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../data/products";

function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    getProductById(itemId).then((data) => setItem(data));
  }, [itemId]);

  if (!item) return <p>Cargando...</p>;

  return (
    <div>
      <h2>{item.name}</h2>
      <p>Categoría: {item.category}</p>
      <p>Precio: ${item.price}</p>

      {/* A futuro: ItemCount */}
      <button>Agregar al carrito</button>
    </div>
  );
}

export default ItemDetailContainer;