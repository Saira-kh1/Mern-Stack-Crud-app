
import './App.css'
import React ,{useEffect , useState} from 'react';
import api from "./Api";
import ProductForm  from './components/ProductForm';
import ProductTable from './components/ProductTab';


function App() {
const [products, setProducts] = useState([]);
const [editing, setEditing] = useState(null); // product being edited
const fetchProducts = async () => {
try {
const res = await api.get("/products");
setProducts(res.data);
} catch (err) {
console.error(err);
alert("Failed to fetch products");
}
};
useEffect(() => {
fetchProducts();
}, []);

const handleSave = async (formData) => {
try {
if (editing) {
// update
const res = await api.put(`/products/${editing._id}`, formData);
setProducts(prev => prev.map(p => p._id === res.data._id ? res.data :
p));
setEditing(null);
} else {
// create
const res = await api.post("/products", payload);
setProducts(prev => [res.data, ...prev]);
}
} catch (err) {
console.error(err);
alert("Save failed");
}
};
const handleEdit = (product) => {
setEditing(product);
window.scrollTo({ top: 0, behavior: "smooth" });
};
const handleDelete = async (id) => {
if (!window.confirm("Are you sure you want to delete this product?"))
return;
try {
await api.delete(`/products/${id}`);
setProducts(prev => prev.filter(p => p._id !== id));
} catch (err) {
console.error(err);
alert("Delete failed");
}
};
return (
<div className="min-h-screen p-8">
<div className="max-w-5xl mx-auto">
<h1 className="text-2xl font-bold mb-6">MERN Product CRUD</h1>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
<div className="md:col-span-1">
<ProductForm
productToEdit={editing}
onSaved={handleSave}
onCancel={() => setEditing(null)}
/>
</div>
<div className="md:col-span-2">
<ProductTable products={products} onEdit={handleEdit}
onDelete={handleDelete} />
</div>
</div>
</div>
</div>

);
}
export default App;
