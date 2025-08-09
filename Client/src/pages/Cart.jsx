import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");
      setCartItems(res.data.cart);
    } catch (err) {
      toast.error("Failed to load cart");
      console.log(err);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/cart/${id}`);
      toast.success("Item removed");
      fetchCart();
    } catch {
      toast.error("Failed to remove item");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item._id} className="flex items-center justify-between border-b py-3">
            <div>
              <h2 className="text-lg font-semibold">{item.product.name}</h2>
              <p className="text-sm text-gray-500">₹{item.product.price}</p>
            </div>
            <button
              onClick={() => removeItem(item._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;