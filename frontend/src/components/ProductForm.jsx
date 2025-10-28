import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ProductForm({ onSaved, productToEdit, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    inStock: true,
    image: null,
    imagePreview: "",
  });

  // ✅ handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ✅ handle image upload preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file),
      }));
    }
  };

  // ✅ populate fields when editing
  useEffect(() => {
    if (productToEdit) {
      setForm({
        name: productToEdit.name || "",
        price: productToEdit.price || "",
        description: productToEdit.description || "",
        category: productToEdit.category || "",
        inStock: productToEdit.inStock ?? true,
        image: null,
        imagePreview: productToEdit.imageUrl
          ? `http://localhost:3000/${productToEdit.imageUrl}` // ✅ show existing image
          : "",
      });
    } else {
      setForm({
        name: "",
        price: "",
        description: "",
        category: "",
        inStock: true,
        image: null,
        imagePreview: "",
      });
    }
  }, [productToEdit]);

  // ✅ handle form submission (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || form.price === "") {
      alert("Please enter product name and price");
      return;
    }

    // Create FormData for image + text
    const productData = new FormData();
    productData.append("name", form.name);
    productData.append("price", form.price);
    productData.append("description", form.description);
    productData.append("category", form.category);
    productData.append("inStock", form.inStock);
    if (form.image) productData.append("image", form.image);

    try {
      if (productToEdit) {
        // ✅ Update product (PUT)
        await axios.put(
          `http://localhost:3000/api/products/${productToEdit._id}`,
          productData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
      } else {
        // ✅ Add new product (POST)
        await axios.post("http://localhost:3000/api/products", productData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      // ✅ notify parent to refresh list
      onSaved();

      // ✅ reset form
      setForm({
        name: "",
        price: "",
        description: "",
        category: "",
        inStock: true,
        image: null,
        imagePreview: "",
      });
    } catch (err) {
      console.error("❌ Error saving product:", err);
      alert("Failed to save product. Check console for details.");
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-3">
        {productToEdit ? "Edit Product" : "Add Product"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          placeholder="Product name"
        />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          type="number"
          className="w-full p-2 border rounded"
          placeholder="Product price"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          placeholder="Description"
        />

        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          placeholder="Category"
        />

        {/* ✅ Image upload section */}
        <div>
          <label className="block mb-1 font-medium">Product Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full p-2 border rounded"
          />

          {form.imagePreview && (
            <img
              src={form.imagePreview}
              alt="Preview"
              className="w-32 h-32 object-cover mt-2 rounded border"
            />
          )}
        </div>

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="inStock"
            checked={form.inStock}
            onChange={handleChange}
          />
          <span>In Stock</span>
        </label>

        <div className="flex space-x-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            {productToEdit ? "Update" : "Add"}
          </button>

          {productToEdit && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
