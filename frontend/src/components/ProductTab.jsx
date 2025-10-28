import React from "react";

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow rounded p-4 overflow-auto">
      <table className="min-w-full table-auto border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">In Stock</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {/* When there are no products */}
          {products.length === 0 && (
            <tr>
              <td
                colSpan="6"
                className="p-4 text-center text-gray-500 border-t"
              >
                No products yet
              </td>
            </tr>
          )}

          {/* Display all products */}
          {products.map((p) => (
            <tr key={p._id} className="border-t hover:bg-gray-50">
              {/* ✅ Product Image */}
              <td className="p-2 border text-center">
                {p.image ? (
                  <img
                    src={`http://localhost:3000${p.image}`}
                    alt={p.name}
                    className="w-16 h-16 object-cover mx-auto rounded"
                  />
                ) : (
                  <span className="text-gray-400 italic">No Image</span>
                )}
              </td>

              <td className="p-2 border">{p.name}</td>
              <td className="p-2 border">${p.price}</td>
              <td className="p-2 border">{p.category || "-"}</td>
              <td className="p-2 border">{p.inStock ? "Yes" : "No"}</td>

              <td className="p-2 border text-center">
                <button
                  onClick={() => onEdit(p)}
                  className="mr-2 px-3 py-1 text-sm bg-yellow-300 hover:bg-yellow-400 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(p._id)}
                  className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
