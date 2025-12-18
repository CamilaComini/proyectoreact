<<<<<<< HEAD
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProducts } from "../data/products";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    getProducts().then((data) => {
      if (categoryId) {
        setItems(data.filter((item) => item.category === categoryId));
      } else {
        setItems(data);
      }
    });
  }, [categoryId]);

  return (
    <div>
      <h2>Catálogo</h2>

      {items.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Precio: ${item.price}</p>

          <Link to={`/item/${item.id}`}>Ver detalle</Link>
        </div>
      ))}
    </div>
=======
function ItemListContainer({ greeting }) {
  return (
    <h2 style={{ padding: "20px" }}>
      {greeting}
    </h2>
>>>>>>> 4231852ffa66e601526fec44df481a8dd595213e
  );
}

export default ItemListContainer;