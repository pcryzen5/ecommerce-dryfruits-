/**
 * Product Details Page - Image gallery, weight selector, reviews
 */
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingCart, Heart, Share2, Check, ChevronRight,
  Minus, Plus, Truck, Shield, RotateCcw, Package
} from 'lucide-react';
import StarRating from '../components/ui/StarRating';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { submitReview } from '../services/api';

const weightOptions = [
  { label: '250g', multiplier: 1 },
  { label: '500g', multiplier: 1.9 },
  { label: '1kg', multiplier: 3.6 },
];

export default function ProductDetails() {
  const { id } = useParams();
  const { currentProduct, fetchProduct, loading } = useProducts();
  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  // Review form
  const [reviewForm, setReviewForm] = useState({ userName: '', rating: 5, comment: '' });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    fetchProduct(id);
    window.scrollTo(0, 0);
  }, [id, fetchProduct]);

  if (loading || !currentProduct) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-forest-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const product = currentProduct;
  const basePrice = product.onSale && product.salePrice ? product.salePrice : product.price;
  const currentPrice = Math.round(basePrice * weightOptions[selectedWeight].multiplier);
  const originalPrice = product.onSale ? Math.round(product.price * weightOptions[selectedWeight].multiplier) : null;

  const handleAddToCart = () => {
    const cartProduct = { ...product, price: currentPrice };
    if (product.onSale && product.salePrice) {
      cartProduct.salePrice = currentPrice;
    }
    addToCart(cartProduct, quantity, weightOptions[selectedWeight].label);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewSubmitting(true);
    try {
      await submitReview({ productId: product.id, ...reviewForm });
      setReviewSuccess(true);
      setReviewForm({ userName: '', rating: 5, comment: '' });
      fetchProduct(id); // Refresh to show new review
      setTimeout(() => setReviewSuccess(false), 3000);
    } catch (err) {
      alert('Failed to submit review');
    }
    setReviewSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-forest-700 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-forest-700 transition-colors">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/shop?category=${product.category}`} className="hover:text-forest-700 transition-colors">{product.category}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-forest-800 font-medium truncate">{product.name}</span>
        </nav>
      </div>

      {/* Product Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-cream-200 shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.onSale && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                  SALE — Save ₹{originalPrice - currentPrice}
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Name */}
            <div>
              <span className="text-sm font-semibold text-wood-500 uppercase tracking-widest">{product.category}</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-forest-900 mt-2">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <StarRating rating={product.rating} size={20} />
              <span className="text-sm text-gray-500">
                ({product.reviews?.length || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-forest-800">₹{currentPrice}</span>
              {originalPrice && (
                <span className="text-xl text-gray-400 line-through">₹{originalPrice}</span>
              )}
              <span className="text-sm text-gray-400">/ {weightOptions[selectedWeight].label}</span>
            </div>

            {/* Stock Status */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
              product.inStock
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></span>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </div>

            {/* Weight Selector */}
            <div>
              <label className="text-sm font-semibold text-forest-800 mb-3 block">Select Weight</label>
              <div className="flex gap-3">
                {weightOptions.map((opt, i) => (
                  <button
                    key={opt.label}
                    onClick={() => setSelectedWeight(i)}
                    className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 border-2 cursor-pointer ${
                      selectedWeight === i
                        ? 'border-forest-800 bg-forest-800 text-white shadow-lg'
                        : 'border-cream-300 bg-white text-gray-600 hover:border-forest-400'
                    }`}
                  >
                    {opt.label}
                    <span className="block text-xs mt-0.5 opacity-70">
                      ₹{Math.round(basePrice * opt.multiplier)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-white border-2 border-cream-300 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-cream-100 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-3 font-semibold text-lg min-w-[60px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-cream-100 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant={added ? 'secondary' : 'primary'}
                size="lg"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1"
              >
                {added ? (
                  <><Check className="w-5 h-5" /> Added to Cart!</>
                ) : (
                  <><ShoppingCart className="w-5 h-5" /> Add to Cart — ₹{(currentPrice * quantity).toLocaleString()}</>
                )}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-cream-200">
              {[
                { icon: Truck, text: 'Free delivery above ₹999' },
                { icon: Shield, text: '100% quality guaranteed' },
                { icon: RotateCcw, text: 'Easy returns within 7 days' },
                { icon: Package, text: 'Vacuum-sealed packaging' },
              ].map(badge => (
                <div key={badge.text} className="flex items-center gap-2 text-xs text-gray-500">
                  <badge.icon className="w-4 h-4 text-forest-600 shrink-0" />
                  {badge.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="flex gap-1 border-b border-cream-200">
            {['description', 'nutrition', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-semibold capitalize transition-all border-b-2 -mb-[1px] cursor-pointer ${
                  activeTab === tab
                    ? 'border-forest-700 text-forest-800'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab === 'reviews' ? `Reviews (${product.reviews?.length || 0})` : tab}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-b-2xl rounded-tr-2xl p-8 border border-t-0 border-cream-200">
            {/* Description Tab */}
            {activeTab === 'description' && (
              <div className="prose prose-green max-w-none">
                <p className="text-gray-600 leading-relaxed text-base">{product.description}</p>
              </div>
            )}

            {/* Nutrition Tab */}
            {activeTab === 'nutrition' && (
              <div>
                <h3 className="font-heading text-xl font-bold text-forest-800 mb-4">Nutritional Information</h3>
                <p className="text-gray-600 leading-relaxed">{product.nutrition || 'Nutritional information coming soon.'}</p>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {/* Review List */}
                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {product.reviews.map(review => (
                      <div key={review.id} className="bg-cream-50 rounded-xl p-5 border border-cream-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-forest-100 rounded-full flex items-center justify-center text-sm font-bold text-forest-800">
                              {review.userName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-forest-800 text-sm">{review.userName}</p>
                              <StarRating rating={review.rating} size={12} />
                            </div>
                          </div>
                          <span className="text-xs text-gray-400">
                            {new Date(review.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mt-2">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-6">No reviews yet. Be the first to review!</p>
                )}

                {/* Review Form */}
                <div className="border-t border-cream-200 pt-8">
                  <h4 className="font-heading text-lg font-bold text-forest-800 mb-4">Write a Review</h4>
                  {reviewSuccess && (
                    <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-xl text-sm font-medium border border-green-200">
                      ✅ Thank you! Your review has been submitted.
                    </div>
                  )}
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <Input
                      label="Your Name"
                      value={reviewForm.userName}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, userName: e.target.value }))}
                      placeholder="Enter your name"
                      required
                    />
                    <div>
                      <label className="block text-sm font-medium text-forest-800 mb-2">Your Rating</label>
                      <StarRating
                        rating={reviewForm.rating}
                        interactive
                        size={28}
                        onRate={(r) => setReviewForm(prev => ({ ...prev, rating: r }))}
                      />
                    </div>
                    <Input
                      label="Your Review"
                      type="textarea"
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                      placeholder="Share your experience with this product..."
                      required
                    />
                    <Button type="submit" loading={reviewSubmitting}>
                      Submit Review
                    </Button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
