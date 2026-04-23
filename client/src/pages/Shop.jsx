/**
 * Shop Page - Full product catalog with filters and sorting
 */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

const allCategories = [
  'Almonds', 'Walnuts', 'Cashews', 'Dates', 'Pistachios',
  'Raisins', 'Figs', 'Seeds', 'Dried Fruits', 'Mixed Nuts', 'Exotic Mixes', 'Herbal'
];

const sortOptions = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'name', label: 'Name A-Z' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, fetchProducts, loading } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState('rating');
  const [showInStock, setShowInStock] = useState(false);
  const [showOnSale, setShowOnSale] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Update from URL params
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '');
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // Filter and sort products
  useEffect(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // In stock filter
    if (showInStock) {
      result = result.filter(p => p.inStock);
    }

    // On sale filter
    if (showOnSale) {
      result = result.filter(p => p.onSale);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => (a.onSale ? a.salePrice : a.price) - (b.onSale ? b.salePrice : b.price));
        break;
      case 'price-high':
        result.sort((a, b) => (b.onSale ? b.salePrice : b.price) - (a.onSale ? a.salePrice : a.price));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        break;
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, searchQuery, sortBy, showInStock, showOnSale]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSearchQuery('');
    setShowInStock(false);
    setShowOnSale(false);
    setSortBy('rating');
    setSearchParams({});
  };

  const hasActiveFilters = selectedCategory || searchQuery || showInStock || showOnSale;

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="text-sm font-semibold text-forest-800 mb-2 block">Search</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value) {
                setSearchParams(prev => { prev.set('search', e.target.value); return prev; });
              } else {
                setSearchParams(prev => { prev.delete('search'); return prev; });
              }
            }}
            className="w-full pl-9 pr-4 py-2.5 bg-cream-50 border border-cream-300 rounded-xl text-sm outline-none focus:border-forest-600 transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Categories */}
      <div>
        <label className="text-sm font-semibold text-forest-800 mb-3 block">Categories</label>
        <div className="space-y-1.5">
          <button
            onClick={() => { setSelectedCategory(''); setSearchParams(prev => { prev.delete('category'); return prev; }); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all cursor-pointer ${
              !selectedCategory ? 'bg-forest-800 text-white font-medium' : 'text-gray-600 hover:bg-forest-50'
            }`}
          >
            All Products
          </button>
          {allCategories.map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setSearchParams(prev => { prev.set('category', cat); return prev; }); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all cursor-pointer ${
                selectedCategory === cat ? 'bg-forest-800 text-white font-medium' : 'text-gray-600 hover:bg-forest-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={showInStock}
            onChange={(e) => setShowInStock(e.target.checked)}
            className="w-4 h-4 text-forest-600 bg-cream-100 border-cream-300 rounded focus:ring-forest-500 cursor-pointer accent-forest-700"
          />
          <span className="text-sm text-gray-600 group-hover:text-forest-800 transition-colors">In Stock Only</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={showOnSale}
            onChange={(e) => setShowOnSale(e.target.checked)}
            className="w-4 h-4 text-forest-600 bg-cream-100 border-cream-300 rounded focus:ring-forest-500 cursor-pointer accent-forest-700"
          />
          <span className="text-sm text-gray-600 group-hover:text-forest-800 transition-colors">On Sale</span>
        </label>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="w-full py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-forest-900 to-forest-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold text-cream-200">
            {selectedCategory || 'All Products'}
          </h1>
          <p className="text-forest-300 mt-2">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-200 sticky top-24">
              <h3 className="font-heading text-lg font-bold text-forest-800 mb-5">Filters</h3>
              <FilterSidebar />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-6 gap-4">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-cream-200 rounded-xl text-sm font-medium hover:bg-forest-50 transition-all cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>

              <div className="flex items-center gap-2 ml-auto">
                <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2.5 bg-white border border-cream-200 rounded-xl text-sm outline-none focus:border-forest-600 transition-all cursor-pointer"
                >
                  {sortOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-100 text-forest-800 rounded-full text-sm font-medium">
                    {selectedCategory}
                    <button onClick={() => { setSelectedCategory(''); setSearchParams(prev => { prev.delete('category'); return prev; }); }} className="hover:text-red-600 cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    &quot;{searchQuery}&quot;
                    <button onClick={() => { setSearchQuery(''); setSearchParams(prev => { prev.delete('search'); return prev; }); }} className="hover:text-red-600 cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* Product Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl h-80 animate-pulse"></div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-cream-200">
                <p className="text-6xl mb-4">🥜</p>
                <h3 className="font-heading text-xl font-bold text-forest-800 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search query</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-forest-800 text-white rounded-xl font-medium hover:bg-forest-700 transition-all cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilterOpen(false)}></div>
          <div className="absolute left-0 top-0 h-full w-80 bg-white shadow-2xl p-6 overflow-y-auto animate-slide-in-right">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading text-lg font-bold text-forest-800">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar />
          </div>
        </div>
      )}
    </div>
  );
}
