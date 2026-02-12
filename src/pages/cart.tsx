import type { CartProduct } from "../types";
import { useNavigate } from "react-router-dom";

interface Props {
  cart: CartProduct[];
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
}

function Cart({ cart, removeFromCart, updateQuantity }: Props) {
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate("/")}>
        Voltar para Home
      </button>

      <h2>Carrinho</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{ border: "1px solid black", padding: 10, marginBottom: 10 }}
        >
          <h3>{item.name}</h3>
          <p>Preço: R$ {item.price}</p>

          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.id, Number(e.target.value))
            }
          />

          <button onClick={() => removeFromCart(item.id)}>
            Excluir
          </button>
        </div>
      ))}

      <h3>Total: R$ {total}</h3>
    </div>
  );
}

export default Cart;
