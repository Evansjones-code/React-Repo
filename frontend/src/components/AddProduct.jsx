import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const AddProduct = ({ getProducts }) => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${VITE_BACKEND_URL}/api/products`, {
        name,
        quantity,
        price,
        image,
      });
      toast.success("Product added successfully!");
      getProducts(); // refresh product list
      setName("");
      setQuantity("");
      setPrice("");
      setImage("");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow-md w-full max-w-md mx-auto"
    >
      <h2 className="text-xl font-bold mb-4">Add Product</h2>

      <label className="block mb-2">
        Name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </label>

      <label className="block mb-2">
        Quantity:
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </label>

      <label className="block mb-2">
        Price:
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </label>

      <label className="block mb-4">
        Image URL:
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </label>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
      >
        Add Product
      </button>
    </form>
  );
};

export default AddProduct;
