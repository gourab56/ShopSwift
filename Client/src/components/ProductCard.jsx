import useAuth from "../context/useAuth";

import api from "../services/api";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
  const { user } = useAuth();

  const handleAddToCart = async () => {
    if (!user) return toast.error("Please login to add to cart");

    try {
      await api.post("/cart", { productId: product._id });
      toast.success("Added to cart");
    } catch (err) {
      toast.error("Failed to add to cart");
      console.log(err);
    }
  };

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-md transition duration-200">
      <img
        src={product.images || "/placeholder.png"}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />
      <h2 className="text-xl font-semibold mt-2">{product.name}</h2>
      <p className="text-gray-600">₹{product.price}</p>
      <p className="text-sm text-gray-400 mt-1">
        {product.description?.slice(0, 60)}...
      </p>
      <div className="mt-3 flex gap-2">
        <button className="bg-blue-600 text-white py-1 px-4 rounded">
          View Details
        </button>
        <button
          onClick={handleAddToCart}
          className="bg-green-600 text-white py-1 px-4 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
