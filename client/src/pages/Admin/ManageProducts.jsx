/**
 * Manage Products - Admin CRUD table with add/edit modal
 */
import { useEffect, useState } from 'react';
import {
  Plus, Pencil, Trash2, X, Search,
  Package, Upload, Loader2
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import StarRating from '../../components/ui/StarRating';
import { useProducts } from '../../context/ProductContext';

const categoryOptions = [
  'Almonds', 'Walnuts', 'Cashews', 'Dates', 'Pistachios',
  'Raisins', 'Figs', 'Seeds', 'Dried Fruits', 'Mixed Nuts', 'Exotic Mixes'
];

const emptyForm = {
  name: '', category: 'Almonds', price: '', salePrice: '',
  weight: '250g', description: '', nutrition: '',
  imageUrl: '', inStock: 1, onSale: 0,
};

export default function ManageProducts() {
  const { products, fetchProducts, createProduct, updateProduct, removeProduct, loading } = useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAddModal = () => {
    setForm(emptyForm);
    setEditingId(null);
    setImageFile(null);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      salePrice: product.salePrice?.toString() || '',
      weight: product.weight,
      description: product.description || '',
      nutrition: product.nutrition || '',
      imageUrl: product.image || '',
      inStock: product.inStock,
      onSale: product.onSale,
    });
    setEditingId(product.id);
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('category', form.category);
    formData.append('price', form.price);
    if (form.salePrice) formData.append('salePrice', form.salePrice);
    formData.append('weight', form.weight);
    formData.append('description', form.description);
    formData.append('nutrition', form.nutrition);
    formData.append('inStock', form.inStock);
    formData.append('onSale', form.onSale);

    if (imageFile) {
      formData.append('image', imageFile);
    } else if (form.imageUrl) {
      formData.append('imageUrl', form.imageUrl);
    }

    let result;
    if (editingId) {
      result = await updateProduct(editingId, formData);
    } else {
      result = await createProduct(formData);
    }

    if (result.success) {
      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
    } else {
      alert(result.message);
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    const result = await removeProduct(id);
    if (!result.success) alert(result.message);
    setDeleteConfirm(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500 mt-1">{products.length} products in catalog</p>
        </div>
        <Button onClick={openAddModal}>
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-200 transition-all"
        />
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <Loader2 className="w-8 h-8 text-forest-600 animate-spin mx-auto" />
            <p className="text-gray-400 mt-3">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No products found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Product</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Price</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Rating</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Stock</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover bg-gray-100"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 text-sm truncate max-w-[200px]">{product.name}</p>
                          <p className="text-xs text-gray-400">{product.weight}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 bg-forest-50 text-forest-700 rounded-lg text-xs font-medium">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-gray-900">
                        ₹{product.onSale && product.salePrice ? product.salePrice : product.price}
                      </p>
                      {product.onSale && product.salePrice && (
                        <p className="text-xs text-gray-400 line-through">₹{product.price}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <StarRating rating={product.rating} size={14} />
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        product.inStock
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {product.inStock ? 'In Stock' : 'Out'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(product.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteConfirm(null)}></div>
          <div className="relative bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fade-in-up">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">Delete Product?</h3>
            <p className="text-sm text-gray-500 mb-6">This action cannot be undone. The product will be permanently removed.</p>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
              <Button variant="danger" className="flex-1" onClick={() => handleDelete(deleteConfirm)}>Delete</Button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-10 overflow-y-auto">
          <div className="absolute inset-0 bg-black/40" onClick={() => setModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl animate-fade-in-up mb-10">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading text-2xl font-bold text-gray-900">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Product Name *"
                  placeholder="e.g., California Almonds"
                  value={form.name}
                  onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))}
                  required
                />
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-forest-800">Category *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm(p => ({ ...p, category: e.target.value }))}
                    className="w-full px-4 py-3 bg-white border-2 border-cream-300 rounded-xl text-gray-800 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-200 transition-all cursor-pointer"
                  >
                    {categoryOptions.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <Input
                  label="Price (₹) *"
                  type="number"
                  placeholder="599"
                  value={form.price}
                  onChange={(e) => setForm(p => ({ ...p, price: e.target.value }))}
                  required
                />
                <Input
                  label="Sale Price (₹)"
                  type="number"
                  placeholder="499"
                  value={form.salePrice}
                  onChange={(e) => setForm(p => ({ ...p, salePrice: e.target.value }))}
                />
                <Input
                  label="Weight"
                  placeholder="250g"
                  value={form.weight}
                  onChange={(e) => setForm(p => ({ ...p, weight: e.target.value }))}
                />
              </div>

              <Input
                label="Description"
                type="textarea"
                placeholder="Describe the product, its origin, taste, and benefits..."
                value={form.description}
                onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))}
              />

              <Input
                label="Nutritional Info"
                type="textarea"
                placeholder="Calories, protein, vitamins, etc."
                value={form.nutrition}
                onChange={(e) => setForm(p => ({ ...p, nutrition: e.target.value }))}
              />

              {/* Image Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-forest-800">Product Image</label>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <Input
                      placeholder="Image URL (or upload below)"
                      value={form.imageUrl}
                      onChange={(e) => setForm(p => ({ ...p, imageUrl: e.target.value }))}
                    />
                  </div>
                </div>
                <label className="flex items-center gap-3 p-4 border-2 border-dashed border-cream-300 rounded-xl hover:border-forest-400 transition-all cursor-pointer">
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    {imageFile ? imageFile.name : 'Or click to upload an image file'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setImageFile(e.target.files[0] || null)}
                  />
                </label>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.inStock === 1}
                    onChange={(e) => setForm(p => ({ ...p, inStock: e.target.checked ? 1 : 0 }))}
                    className="w-4 h-4 accent-forest-700 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-gray-700">In Stock</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.onSale === 1}
                    onChange={(e) => setForm(p => ({ ...p, onSale: e.target.checked ? 1 : 0 }))}
                    className="w-4 h-4 accent-forest-700 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-gray-700">On Sale</span>
                </label>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button variant="ghost" type="button" onClick={() => setModalOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" loading={submitting} className="flex-1">
                  {editingId ? 'Update Product' : 'Create Product'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
