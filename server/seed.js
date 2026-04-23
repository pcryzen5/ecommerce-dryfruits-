/**
 * Seed Script - Populates MongoDB with sample data
 * Run with: node seed.js
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Review = require('./models/Review');
const Contact = require('./models/Contact');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

const seed = async () => {
  try {
    console.log('🌱 Connecting to MongoDB for seeding...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected.');

    // --- Clear Existing Data ---
    console.log('🧹 Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Review.deleteMany({});
    await Contact.deleteMany({});

    // --- Seed Admin Users ---
    const admin = new User({
      name: 'Admin',
      email: 'admin@dryfruitswala.com',
      password: 'admin123',
      role: 'admin'
    });
    await admin.save();

    const samAdmin = new User({
      name: 'Sam Admin',
      email: 'sam@dryfruitswala.com',
      password: 'sam123',
      role: 'admin'
    });
    await samAdmin.save();
    console.log('✅ Admin users created: (admin@dryfruitswala.com / admin123) & (sam@dryfruitswala.com / sam123)');

    // --- Seed Products ---
    const productsData = [
      {
        name: 'California Almonds Premium',
        category: 'Almonds',
        price: 599,
        salePrice: 499,
        weight: '250g',
        image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
        description: 'Hand-picked California almonds, rich in protein and vitamin E. Our premium grade almonds are carefully selected for their superior taste and crunch. Perfect for snacking, baking, or adding to your morning smoothie.',
        nutrition: 'Calories: 164 per 28g | Protein: 6g | Fat: 14g | Fiber: 3.5g | Vitamin E: 37% DV | Magnesium: 19% DV',
        inStock: 1, rating: 4.8, onSale: 1
      },
      {
        name: 'Kashmir Walnuts Halves',
        category: 'Walnuts',
        price: 799,
        salePrice: null,
        weight: '250g',
        image: 'https://images.unsplash.com/photo-1563635707390-009c8f9b9afd?w=400',
        description: 'Premium Kashmiri walnut halves sourced from the pristine valleys of Kashmir. Known for their lighter color and delicate, buttery flavor. Rich in Omega-3 fatty acids for heart and brain health.',
        nutrition: 'Calories: 185 per 28g | Protein: 4.3g | Fat: 18.5g | Omega-3: 2.5g | Fiber: 1.9g | Manganese: 48% DV',
        inStock: 1, rating: 4.6, onSale: 0
      },
      {
        name: 'Goan Cashews W240',
        category: 'Cashews',
        price: 899,
        salePrice: 799,
        weight: '250g',
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400',
        description: 'Premium W240 whole cashews from the sunny coast of Goa. Buttery smooth with a naturally sweet flavor. Roasted to perfection and lightly salted for an irresistible crunch.',
        nutrition: 'Calories: 157 per 28g | Protein: 5.2g | Fat: 12.4g | Iron: 11% DV | Zinc: 10% DV | Copper: 31% DV',
        inStock: 1, rating: 4.7, onSale: 1
      },
      {
        name: 'Medjool Dates Royal',
        category: 'Dates',
        price: 699,
        salePrice: null,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1593354832561-5a0e0c732654?w=400',
        description: 'The king of dates — large, luscious Medjool dates with caramel-like sweetness. Naturally sweet and incredibly moist. A perfect healthy substitute for refined sugar in smoothies and desserts.',
        nutrition: 'Calories: 66 per date | Carbs: 18g | Fiber: 1.6g | Potassium: 5% DV | Magnesium: 3% DV | Natural sugars',
        inStock: 1, rating: 4.9, onSale: 0
      },
      {
        name: 'Iranian Pistachios Roasted',
        category: 'Pistachios',
        price: 999,
        salePrice: 849,
        weight: '250g',
        image: 'https://images.unsplash.com/photo-1525706258355-70e27043af44?w=400',
        description: 'Vibrant green Iranian pistachios, lightly roasted and salted. Known worldwide for their distinctive flavor and satisfying crack. Each pistachio is naturally opened for your convenience.',
        nutrition: 'Calories: 159 per 28g | Protein: 5.7g | Fat: 12.8g | Fiber: 3g | Vitamin B6: 28% DV | Thiamine: 12% DV',
        inStock: 1, rating: 4.5, onSale: 1
      },
      {
        name: 'Afghan Green Raisins',
        category: 'Raisins',
        price: 349,
        salePrice: null,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1596273501764-f5aa960da3de?w=400',
        description: 'Premium Afghan green raisins — sun-dried to preserve their natural sweetness and emerald color. Seedless, plump, and bursting with flavor. Perfect for trail mixes, cereals, or as a standalone snack.',
        nutrition: 'Calories: 85 per 28g | Carbs: 22g | Fiber: 1g | Iron: 3% DV | Potassium: 4% DV | Antioxidant-rich',
        inStock: 1, rating: 4.3, onSale: 0
      },
      {
        name: 'Turkish Dried Figs',
        category: 'Figs',
        price: 549,
        salePrice: null,
        weight: '250g',
        image: 'https://images.unsplash.com/photo-1601379329542-31c59347e2b8?w=400',
        description: 'Sun-dried Turkish Smyrna figs with a honey-sweet taste and chewy texture. Dense with nutrients and dietary fiber. An ancient superfood enjoyed for millennia across the Mediterranean.',
        nutrition: 'Calories: 47 per fig | Carbs: 12g | Fiber: 1.9g | Calcium: 3% DV | Potassium: 4% DV | Manganese: 4% DV',
        inStock: 1, rating: 4.4, onSale: 0
      },
      {
        name: 'Premium Mixed Nuts',
        category: 'Mixed Nuts',
        price: 1099,
        salePrice: 949,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400',
        description: 'A curated blend of almonds, cashews, walnuts, and pistachios. Each nut is individually roasted to bring out its unique flavor. The ultimate party snack and the perfect gift for loved ones.',
        nutrition: 'Calories: 170 per 28g | Protein: 5g | Fat: 15g | Fiber: 2g | Mixed vitamins and minerals | Heart-healthy fats',
        inStock: 1, rating: 4.7, onSale: 1
      },
      {
        name: 'Organic Pumpkin Seeds',
        category: 'Seeds',
        price: 399,
        salePrice: null,
        weight: '250g',
        image: 'https://images.unsplash.com/photo-1622484211148-c81b8e76904e?w=400',
        description: 'Raw, organic pumpkin seeds (pepitas) — a powerhouse of nutrition. Loaded with zinc, magnesium, and plant-based protein. Lightly toasted for a nutty crunch. Great for salads, yogurt, or solo snacking.',
        nutrition: 'Calories: 151 per 28g | Protein: 7g | Fat: 13g | Zinc: 14% DV | Magnesium: 37% DV | Iron: 14% DV',
        inStock: 1, rating: 4.2, onSale: 0
      },
      {
        name: 'Chia Seeds Super Food',
        category: 'Seeds',
        price: 449,
        salePrice: 379,
        weight: '250g',
        image: 'https://images.unsplash.com/photo-1511690743698-d9d18f7e20f1?w=400',
        description: 'Nutrient-dense chia seeds — the ultimate superfood. Rich in omega-3 fatty acids, fiber, and protein. Add to smoothies, overnight oats, or make refreshing chia pudding. Sourced from organic farms.',
        nutrition: 'Calories: 137 per 28g | Protein: 4.4g | Omega-3: 5g | Fiber: 10.6g | Calcium: 18% DV | Phosphorus: 27% DV',
        inStock: 1, rating: 4.6, onSale: 1
      },
      {
        name: 'Turkish Dried Apricots',
        category: 'Dried Fruits',
        price: 499,
        salePrice: null,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1590502160462-58b41354f588?w=400',
        description: 'Plump, sun-dried Turkish apricots with a sweet-tangy flavor. No added sugar, no preservatives — just pure, natural goodness. Rich in vitamin A, potassium, and dietary fiber.',
        nutrition: 'Calories: 67 per 4 pieces | Carbs: 17g | Fiber: 2g | Vitamin A: 10% DV | Potassium: 6% DV | Iron: 4% DV',
        inStock: 1, rating: 4.5, onSale: 0
      },
      {
        name: 'Exotic Trail Mix Delight',
        category: 'Exotic Mixes',
        price: 1299,
        salePrice: 1099,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400',
        description: 'An exotic blend of macadamia nuts, Brazil nuts, cranberries, goji berries, and dark chocolate chips. A premium trail mix for the adventurous palate. Perfect for gifting and special occasions.',
        nutrition: 'Calories: 180 per 28g | Protein: 4g | Fat: 14g | Fiber: 2.5g | Antioxidants | Mixed vitamins',
        inStock: 1, rating: 4.8, onSale: 1
      },
      {
        name: 'Organic Green Tea',
        category: 'Herbal',
        price: 399,
        salePrice: 349,
        weight: '100g',
        image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
        description: 'Pure, organic green tea leaves sourced from high-altitude gardens. Rich in antioxidants and perfectly balanced for a soothing experience. Naturally refreshing and metabolism-boosting.',
        nutrition: 'Servings: 50 cups | Antioxidents: High | Caffeine: Moderate | L-Theanine: 25mg per cup',
        inStock: 1, rating: 4.7, onSale: 1
      },
      {
        name: 'Kashmiri Raw Honey',
        category: 'Herbal',
        price: 899,
        salePrice: null,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400',
        description: 'Unprocessed, raw honey from the forests of Kashmir. Multi-floral and cold-extracted to preserve natural enzymes and pollen. A perfect natural sweetener with therapeutic benefits.',
        nutrition: 'Calories: 60 per tbsp | Enzymes: Active | Process: Cold Extracted | 100% Pure',
        inStock: 1, rating: 4.9, onSale: 0
      },
      {
        name: 'Premium Kashmiri Saffron (Kesar)',
        category: 'Herbal',
        price: 499,
        salePrice: 449,
        weight: '1g',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400',
        description: 'Highest grade Lacha saffron from the fields of Pampore, Kashmir. Known for its intense aroma, vivid color, and deep flavor. Hand-picked and lab-tested for purity. The ultimate culinary and wellness luxury.',
        nutrition: 'Grade: AAA+ | Type: Lacha | Safranal: High | Crocin: >220',
        inStock: 1, rating: 5.0, onSale: 1
      }
    ];

    const seededProducts = await Product.insertMany(productsData);
    console.log(`✅ ${seededProducts.length} products seeded.`);

    // --- Seed Sample Orders ---
    const ordersData = [
      {
        customerName: 'Rajesh Kumar',
        customerEmail: 'rajesh@example.com',
        customerPhone: '9876543210',
        address: '42, MG Road, Bengaluru, Karnataka 560001',
        items: [
          { productId: seededProducts[0]._id, name: seededProducts[0].name, quantity: 2, price: 499, weight: '250g' },
          { productId: seededProducts[3]._id, name: seededProducts[3].name, quantity: 1, price: 699, weight: '500g' }
        ],
        total: 1697,
        status: 'Delivered'
      },
      {
        customerName: 'Priya Sharma',
        customerEmail: 'priya@example.com',
        customerPhone: '9876543211',
        address: '15, Connaught Place, New Delhi 110001',
        items: [
          { productId: seededProducts[7]._id, name: seededProducts[7].name, quantity: 1, price: 949, weight: '500g' }
        ],
        total: 949,
        status: 'Shipped'
      }
    ];
    await Order.insertMany(ordersData);
    console.log(`✅ Sample orders seeded.`);

    // --- Seed Sample Reviews ---
    const reviewsData = [
      { productId: seededProducts[0]._id, userName: 'Anita M.', rating: 5, comment: 'Best almonds I have ever tasted! Perfectly crunchy and fresh. Will order again.' },
      { productId: seededProducts[0]._id, userName: 'Rahul T.', rating: 4, comment: 'Great quality, though slightly pricey. The packaging was excellent.' },
      { productId: seededProducts[3]._id, userName: 'Meera K.', rating: 5, comment: 'These Medjool dates are absolutely divine! So soft and caramel-like.' }
    ];
    await Review.insertMany(reviewsData);
    console.log(`✅ Sample reviews seeded.`);

    console.log('🎉 Seeding complete!');
    await mongoose.connection.close();
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seed();
