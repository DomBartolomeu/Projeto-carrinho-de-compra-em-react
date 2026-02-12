import { products } from "../data/products";
import type { Product } from "../types";
import { useNavigate } from "react-router-dom";

interface Props {
  addToCart: (product: Product) => void;
}

function Home({ addToCart }: Props) {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <div style={{ textAlign: "right" }}>
        <button onClick={() => navigate("/cart")}>
          Ir para o Carrinho
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          marginTop: 20,
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{ border: "1px solid black", padding: 10 }}
          >
            <h3>{product.name}</h3>
            <p>R$ {product.price}</p>
            <button onClick={() => addToCart(product)}>
              Adicionar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
