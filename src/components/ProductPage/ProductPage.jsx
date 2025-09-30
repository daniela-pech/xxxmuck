import { Header } from "../Header/Header";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await fetch(
        `https://apps.kodim.cz/react-2/xxxmuck/products/${id}`,
      );
      const data = await response.json();
      setProduct(data);
    };
    load();
  }, [id]);

  if (!product) {
    return (
      <>
        <Header />
        <div className="item">
          <p>Načítám…</p>
        </div>
      </>
    );
  }
  return (
    <>
      <Header />
      <div className="item">
        <img src={product.image} alt={product.name} />
        <div className="item-text">
          <h1>{product.name}</h1>
          <button>Objednat</button>
          <p></p>
        </div>
      </div>
    </>
  );
}
