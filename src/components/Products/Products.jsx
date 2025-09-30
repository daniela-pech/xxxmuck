import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function Products({ image, name }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(
        "https://apps.kodim.cz/react-2/xxxmuck/products",
      );
      const data = await response.json();

      setProducts(data);
    };

    getData();
  }, []);

  return (
    <>
      {products.map((product) => {
        return (
          <div key={product.id}>
            <img src={product.image} alt="" />
            <Link to={`/product/${product.id}`}>
              <h2>{product.name}</h2>
            </Link>
          </div>
        );
      })}
    </>
  );
}
