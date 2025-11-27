import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";

function App() {
  return (
    <>
      <NavBar />
      <ItemListContainer greeting="Bienvenido a Puntolan, tu tienda de tecnología" />
    </>
  );
}

export default App;