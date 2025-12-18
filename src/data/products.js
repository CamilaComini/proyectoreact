const products = [
  { id: 1, name: "Notebook Dell", category: "notebooks", price: 1200 },
  { id: 2, name: "MacBook Pro", category: "notebooks", price: 2000 },
  { id: 3, name: "iPhone 15", category: "celulares", price: 1500 },
  { id: 4, name: "Samsung S23", category: "celulares", price: 1300 },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 1000);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((p) => p.id === Number(id)));
    }, 1000);
  });
};