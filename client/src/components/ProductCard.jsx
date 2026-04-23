/**
 * ProductCard Component - Display a product with hover effects
 */
import { Link } from 'react-router-dom';
import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import StarRating from './ui/StarRating';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, className = '' }) {
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const displayPrice = product.onSale && product.salePrice ? product.salePrice : product.price;

  return (
    <Link
      to={`/product/${product.id}`}
      className={`group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-ambient transition-all duration-500 border border-cream-200 hover:border-primary-container ${className}`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square bg-cream-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Sale Badge */}
        {product.onSale ? (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse-soft">
            SALE
          </div>
        ) : null}

        {/* Stock Badge */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-bold">
              Out of Stock
            </span>
          </div>
        )}

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock || added}
            className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-white text-primary hover:bg-primary hover:text-white'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added!
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        {/* Category */}
        <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest">
          {product.category}
        </span>

        {/* Name */}
        <h3 className="font-heading text-lg font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        <StarRating rating={product.rating} size={14} />

        {/* Price */}
        <div className="flex items-center gap-2 pt-1 border-t border-cream-100 mt-2">
          <span className="text-xl font-bold text-primary">
            ₹{displayPrice}
          </span>
          {product.onSale && product.salePrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.price}
            </span>
          )}
          <span className="text-xs text-gray-400 ml-auto">
            / {product.weight}
          </span>
        </div>
      </div>
    </Link>
  );
}
