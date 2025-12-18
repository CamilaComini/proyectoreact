import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
<<<<<<< HEAD
import ItemDetailContainer from "./components/ItemDetailContainer";
import { Routes, Route } from "react-router-dom";
=======
>>>>>>> 4231852ffa66e601526fec44df481a8dd595213e

function App() {
  return (
    <>
      <NavBar />
<<<<<<< HEAD

      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:categoryId" element={<ItemListContainer />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
      </Routes>
=======
      <ItemListContainer greeting="Bienvenido a Puntolan, tu tienda de tecnología" />
>>>>>>> 4231852ffa66e601526fec44df481a8dd595213e
    </>
  );
}

export default App;