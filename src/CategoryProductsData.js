const adjectives = ["Best", "Fresh", "Pure", "Daily", "Royal", "Tasty", "Quality", "Premium", "Organic", "Classic"];

// Brand lookup to assign realistic brands to generated products
const brandLookup = {
  "tata-sampann": "Tata Sampann",
  "aashirvaad": "Aashirvaad",
  "maggie": "Maggie",
  "amul-taaza": "Amul Taaza",
  "cold-drink": "PepsiCo",
  "daawat-rice": "Daawat",
  "tea": "Tata Tea",
  "masala": "MDH Masala",
  "organic-vegetable": "Organic India",
  "shampoo": "Clinic Plus",
  "organic-fruits": "Organic India",
  "non-veg": "Fresh Meats",
  "breakfast-dairy": "Amul",
  "meats-seafood": "Fresh Meats",
  "breads-bakery": "Britannia",
  "chips-snacks": "Bingo",
  "medical-healthcare": "Himalaya",
  "biscuits-snacks": "Parle",
  "frozen-foods": "McCain",
  "grocery-staples": "Tata Sampann",
  "other-items": "Desi Mart",
  "beverages": "Coca Cola",
  "fruits-vegetables": "Organic India",
  "household-needs": "Dettol",
  "diet-foods": "Quaker",
  "healthy-foods": "Organic India",
  "vitamin-items": "Revital"
};

// helper function to generate products dynamically
function generateProducts(categoryName, slug, images) {
  const products = [];
  for (let i = 0; i < images.length; i++) {
    const adj = adjectives[i % adjectives.length];
    const rating = Number((Math.random() * 2 + 3).toFixed(1));
    const reviewCount = Math.floor(Math.random() * 145) + 5;
    const price = Math.floor(Math.random() * 80) + 20;
    const oldPrice = Math.floor(price * 1.3);
    const brand = brandLookup[slug] || "Desi Mart";
    const status = Math.random() > 0.3 ? "In Stock" : "On Sale";
    const name = `${adj} ${categoryName} Item ${i}`;

    products.push({
      id: `${slug}-${i}`,
      name: name,
      category: slug,
      weight: "500g Pack",
      price: price,
      oldPrice: oldPrice,
      discount: "25% Off",
      image: images[i],
      img: images[i],
      rating: rating,
      reviewCount: reviewCount,
      brand: brand,
      status: status,
      description: `Premium quality ${name} brought to you by Desi Mart. 100% organic, freshly packed, and completely healthy.`
    });
  }
  return products;
}

// Master list of all products
export const allProducts = [];

// Specific custom products for homepage sections
export const featuredGroceryProducts = [
  { id: 'fg-real-juice', name: 'Real Juice Har Sip Mein Freshness', category: 'beverages', price: 209, oldPrice: 280, discount: '25% Off', image: '/anar.jpg', img: '/anar.jpg', weight: '500g Pack', rating: 4.8, reviewCount: 95, brand: 'Real', status: 'In Stock', description: 'Real Fruit Power juice is a delicious beverage packed with the natural goodness of fresh fruits. Enjoy pure freshness in every sip.' },
  { id: 'fg-bourbon', name: 'Bourbon Biscuits Tea Time Ka Perfect Partner', category: 'biscuits-snacks', price: 50, oldPrice: 65, discount: '25% Off', image: '/brown1.jpg', img: '/brown1.jpg', weight: '500g Pack', rating: 4.5, reviewCount: 120, brand: 'Bourbon', status: 'In Stock', description: 'Crunchy chocolate biscuits filled with chocolate cream and sprinkled with sugar crystals. Ideal companion for your tea time.' },
  { id: 'fg-amul-dahi', name: 'Amul Masti Dahi Fresh & Healthy Dahi', category: 'breakfast-dairy', price: 250, oldPrice: 320, discount: '25% Off', image: '/amul.jpg', img: '/amul.jpg', weight: '500g Pack', rating: 4.7, reviewCount: 88, brand: 'Amul', status: 'In Stock', description: 'Amul Masti Dahi is pasteurized and prepared from fresh, high-quality milk. It is creamy, thick, and delicious.' },
  { id: 'fg-bingo', name: 'Bingo Mad Angles Har Bite Mein Masti', category: 'chips-snacks', price: 19, oldPrice: 25, discount: '25% Off', image: '/bingo.jpg', img: '/bingo.jpg', weight: '500g Pack', rating: 4.2, reviewCount: 54, brand: 'Bingo', status: 'In Stock', description: 'Perfect triangular chips made with a base of corn meal. Extremely crunchy and flavored with unique spices.' },
  { id: 'fg-maska-chaska', name: 'Maska Chaska Crackers Crunchy & Tasty Snacks', category: 'biscuits-snacks', price: 50, oldPrice: 65, discount: '25% Off', image: '/maska.jpg', img: '/maska.jpg', weight: '500g Pack', rating: 4.6, reviewCount: 77, brand: 'Maska Chaska', status: 'In Stock', description: 'Crunchy crackers flavored with a unique blend of butter and herbs. A perfect salty treat for anytime munching.' },
  { id: 'fg-baskin-robbins', name: 'Baskin Robbins Every Scoop, Pure Joy', category: 'breakfast-dairy', price: 349, oldPrice: 450, discount: '25% Off', image: '/br.jpg', img: '/br.jpg', weight: '500g Pack', rating: 4.9, reviewCount: 142, brand: 'Baskin Robbins', status: 'In Stock', description: 'Rich, creamy Baskin Robbins ice cream made with the finest ingredients. Indulge in absolute chocolatey joy.' },
  { id: 'fg-coconut-water', name: 'Coconut Water Natures Pure Hydration', category: 'beverages', price: 179, oldPrice: 220, discount: '25% Off', image: '/coco.jpg', img: '/coco.jpg', weight: '500g Pack', rating: 4.8, reviewCount: 65, brand: 'Desi Mart', status: 'In Stock', description: '100% natural coconut water, loaded with essential minerals and electrolytes. Ultimate thirst quencher.' },
  { id: 'fg-milk', name: 'Milk Pure Goodness Every Day', category: 'breakfast-dairy', price: 19, oldPrice: 25, discount: '25% Off', image: '/milk.jpg', img: '/milk.jpg', weight: '500g Pack', rating: 4.4, reviewCount: 110, brand: 'Desi Mart', status: 'In Stock', description: 'Fresh and nutritious milk sourced directly from daily farms. Pasteurized and packed for daily health.' },
  { id: 'fg-tang', name: 'Tang Instant Refreshment Anytime', category: 'beverages', price: 109, oldPrice: 140, discount: '25% Off', image: '/tang.jpg', img: '/tang.jpg', weight: '500g Pack', rating: 4.3, reviewCount: 89, brand: 'Tang', status: 'In Stock', description: 'Instant fruit flavored drink mix. Just add water and enjoy a refreshing orange flavor anytime.' },
  { id: 'fg-cake', name: 'Cake Freshly Baked Happiness', category: 'breads-bakery', price: 29, oldPrice: 38, discount: '25% Off', image: '/cake.jpg', img: '/cake.jpg', weight: '500g Pack', rating: 4.5, reviewCount: 72, brand: 'Desi Mart', status: 'In Stock', description: 'Soft, moist, and delicious sponge cake. Perfect for celebrations or a quick sweet snack.' },
  { id: 'fg-melody', name: 'Melody Chocolatey Caramel Delight', category: 'chips-snacks', price: 59, oldPrice: 78, discount: '25% Off', image: '/melody.jpg', img: '/melody.jpg', weight: '500g Pack', rating: 4.6, reviewCount: 96, brand: 'Melody', status: 'In Stock', description: 'Parle Melody features a thick chocolate core wrapped in a smooth caramel outer shell. Extremely delicious.' },
  { id: 'fg-muesli', name: 'Muesli Healthy Start Every Morning', category: 'breakfast-dairy', price: 189, oldPrice: 240, discount: '25% Off', image: '/muesli.jpg', img: '/muesli.jpg', weight: '500g Pack', rating: 4.7, reviewCount: 105, brand: 'Desi Mart', status: 'In Stock', description: 'Nutritious breakfast muesli packed with rolled oats, dried fruits, nuts, and seeds. Perfect start to your morning.' }
];

export const discountFeaturedProducts = [
  { id: 'pwd-f-alpro1', name: 'Alpro Organic Flavored Fresh Juice', category: 'beverages', price: 15.0, oldPrice: 20.0, discount: '25% Off', image: '/real1.jpg', img: '/real1.jpg', weight: '500g Pack', rating: 4.7, reviewCount: 45, brand: 'Alpro', status: 'On Sale', description: 'Alpro Organic juice delivers a smooth, flavorful taste derived from organic fruits. Healthy and delicious.' },
  { id: 'pwd-f-alpro2', name: 'Alpro Organic Flavored Fresh Juice Special', category: 'cold-drink', price: 15.0, oldPrice: 20.0, discount: '25% Off', image: '/desi1.jpg', img: '/desi1.jpg', weight: '500g Pack', rating: 4.8, reviewCount: 39, brand: 'Alpro', status: 'On Sale', description: 'Special edition Alpro organic flavored juice, rich in natural vitamins and minerals with zero added sugar.' }
];

export const discountProducts = [
  { id: 'pwd-p-maska', name: 'Maska Chaska Crackers Crunchy & Tasty Snacks', category: 'biscuits-snacks', price: 29, oldPrice: 36, discount: '25% Off', image: '/maska.jpg', img: '/maska.jpg', weight: '500g Pack', rating: 4.6, reviewCount: 77, brand: 'Maska Chaska', status: 'On Sale', description: 'Crunchy crackers flavored with butter and herbs. Ideal salty treat.' },
  { id: 'pwd-p-bourbon', name: 'Bourbon Biscuits Tea Time Ka Perfect Partner', category: 'biscuits-snacks', price: 50, oldPrice: 65, discount: '25% Off', image: '/brown1.jpg', img: '/brown1.jpg', weight: '500g Pack', rating: 4.5, reviewCount: 120, brand: 'Bourbon', status: 'On Sale', description: 'Chocolatey bourbon biscuits with cream filling.' },
  { id: 'pwd-p-amul', name: 'Amul Masti Dahi Fresh & Healthy Dahi', category: 'breakfast-dairy', price: 19, oldPrice: 25, discount: '25% Off', image: '/amul.jpg', img: '/amul.jpg', weight: '500g Pack', rating: 4.7, reviewCount: 88, brand: 'Amul', status: 'On Sale', description: 'Thick and creamy curd made under hygienic conditions.' },
  { id: 'pwd-p-bingo', name: 'Bingo Mad Angles Har Bite Mein Masti', category: 'chips-snacks', price: 90, oldPrice: 120, discount: '25% Off', image: '/bingo.jpg', img: '/bingo.jpg', weight: '500g Pack', rating: 4.2, reviewCount: 54, brand: 'Bingo', status: 'On Sale', description: 'Triangular corn chips flavored with dynamic spices.' }
];

export const trendingProducts = [
  { id: 'tp-pastine', name: "Pastine Mellin Filid", category: "grocery-staples", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/07.jpg", img: "/07.jpg", rating: 4.4, reviewCount: 30, brand: "Mellin", status: "In Stock", description: "Delicious Pastine Mellin Filid pasta, perfect for baby meals or light soups. Made with selected wheat flour." },
  { id: 'tp-tenero1', name: "Di Grano Tenero", category: "grocery-staples", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/15.jpg", img: "/15.jpg", rating: 4.3, reviewCount: 22, brand: "Di Grano", status: "In Stock", description: "High-quality soft wheat grain flour, perfect for baking soft breads, cakes, or traditional Indian chapatis." },
  { id: 'tp-mellin', name: "Mellin Grano Tenero", category: "grocery-staples", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/oats.jpg", img: "/oats.jpg", rating: 4.5, reviewCount: 45, brand: "Mellin", status: "In Stock", description: "Specialty wheat cereal from Mellin. Provides essential nutrients for energy and digestion." },
  { id: 'tp-tenero2', name: "Grano Tenero Premium", category: "grocery-staples", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/flax.jpg", img: "/flax.jpg", rating: 4.2, reviewCount: 18, brand: "Grano", status: "In Stock", description: "Premium grain seeds, rich in dietary fiber and nutrients. Excellent for healthy grain cereals." },
  { id: 'tp-jack', name: "Jack Froot", category: "fruits-vegetables", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/jack.jpg", img: "/jack.jpg", rating: 4.6, reviewCount: 60, brand: "Organic India", status: "In Stock", description: "Freshly sliced organic jackfruit, known for its sweet taste and rich texture. Packed hygienically." },
  { id: 'tp-mango', name: "Fresh Mango", category: "fruits-vegetables", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/mango.jpg", img: "/mango.jpg", rating: 4.8, reviewCount: 85, brand: "Organic India", status: "In Stock", description: "Juicy, ripe organic mangoes with sweet pulp and wonderful aroma. A perfect summer treat." },
  { id: 'tp-juice', name: "Fresh Juice", category: "beverages", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/15.jpg", img: "/15.jpg", rating: 4.4, reviewCount: 38, brand: "PepsiCo", status: "In Stock", description: "100% freshly squeezed juice, filled with vitamins and natural sweetness. Refreshing drink." },
  { id: 'tp-pastine2', name: "Pastine Mellin", category: "grocery-staples", weight: "500g Pack", price: 36, oldPrice: 48, discount: "25% Off", image: "/7.jpg", img: "/7.jpg", rating: 4.3, reviewCount: 29, brand: "Mellin", status: "In Stock", description: "Mellin pasta products specially crafted to meet dietary needs. Safe, nutritious, and easy to cook." }
];

// Helper to add generated items to allProducts
const addGenerated = (categoryName, slug, images) => {
  const products = generateProducts(categoryName, slug, images);
  allProducts.push(...products);
};

// Generate and push standard category products
addGenerated("Breakfast & Dairy", "breakfast-dairy", ["/amul.jpg", "/milk1.jpg", "/milk2.jpg", "/milk3.jpg"]);
addGenerated("Meats & Seafood", "meats-seafood", ["/meat.jpg", "/meat1.jpg", "/chik.jpg", "/fish.jpg"]);
addGenerated("Breads & Bakery", "breads-bakery", ["/cake.jpg", "/br.jpg"]);
addGenerated("Chips & Snacks", "chips-snacks", ["/bingo.jpg", "/melody.jpg"]);
addGenerated("Medical Healthcare", "medical-healthcare", ["/milk.jpg"]);
addGenerated("Biscuits & Snacks", "biscuits-snacks", ["/brown1.jpg", "/maska.jpg"]);
addGenerated("Frozen Foods", "frozen-foods", ["/fries.jpg", "/corn.jpg", "/momo.jpg"]);
addGenerated("Grocery & Staples", "grocery-staples", ["/maska.jpg", "/rice1.jpg", "/rice2.jpg"]);
addGenerated("Other Items", "other-items", ["/melody.jpg"]);
addGenerated("Beverages", "beverages", ["/coco.jpg", "/tang.jpg", "/coco2.jpg"]);
addGenerated("Fruits & Vegetables", "fruits-vegetables", ["/anar.jpg", "/bhindi.jpg", "/broccoli.jpg"]);
addGenerated("Household Needs", "household-needs", ["/muesli.jpg"]);

// Generate and push slider brand categories
addGenerated("Tata Sampann", "tata-sampann", ["/1.jpg", "/dal1.jpg", "/dal2.jpg", "/dl3.jpg", "/dal4.jpg"]);
addGenerated("Aashirvaad", "aashirvaad", ["/2.jpg", "/aata1.jpg", "/aata2.jpg", "/aata3.jpg", "/aata4.jpg"]);
addGenerated("Maggie", "maggie", ["/3.jpg", "/maggie1.jpg", "/maggie2.jpg", "/maggie3.jpg", "/maggie4.jpg", "/maggie5.jpg", "/maggie6.jpg", "/maggie7.jpg"]);
addGenerated("Amul Taaza", "amul-taaza", ["/4.jpg", "/milk1.jpg", "/milk2.jpg", "/milk3.jpg", "/milk4.jpg"]);
addGenerated("Cold Drink", "cold-drink", ["/c1.jpg", "/c2.jpg", "/c3.jpg", "/c4.jpg", "/c5.jpg", "/c6.jpg", "/15.jpg"]);
addGenerated("Daawat Rice", "daawat-rice", ["/7.jpg", "/rice1.jpg", "/rice2.jpg", "/rice3.jpg", "/rice4.jpg", "/rice5.jpg", "/rice6.jpg"]);
addGenerated("Tea", "tea", ["/8.jpg", "/t1.jpg", "/t2.jpg", "/t3.jpg", "/t4.jpg", "/t5.jpg", "/t6.jpg", "/t7.jpg", "/t9.jpg"]);
addGenerated("Masala", "masala", ["/9.jpg", "/mas1.jpg", "/mas2.jpg", "/mas3.jpg", "/mas4.jpg", "/mas5.jpg", "/mas6.jpg"]);
addGenerated("Organic Vegetable", "organic-vegetable", ["/10.jpg", "/vegi1.jpg", "/vegi2.jpg", "/vegi3.jpg", "/vegi4.jpg", "/vegi5.jpg", "/vegi6.jpg", "/vegi7.jpg", "/vegi8.jpg", "/vegi9.jpg"]);
addGenerated("Shampoo", "shampoo", ["/11.jpg", "/sham1.jpg", "/sham2.jpg", "/sham3.jpg", "/sham4.jpg", "/sham5.jpg", "/sham6.jpg"]);
addGenerated("Organic Fruits", "organic-fruits", ["/12.jpg", "/f1.jpg", "/f2.jpg", "/f3.jpg", "/f4.jpg", "/f5.jpg", "/f6.jpg", "/f7.jpg", "/f8.jpg"]);
addGenerated("Non Veg", "non-veg", ["/13.jpg", "/egg2.jpg", "/fish1.jpg", "/liver.jpg", "/m1.jpg"]);

// Generate and push Weekly Best Selling tabs
addGenerated("Diet Foods", "diet-foods", ["/muesli.jpg", "/100.jpg", "/oats.jpg", "/flax.jpg", "/chia.jpg", "/olive.jpg", "/rice2.jpg", "/seed.jpg", "/tele.jpg", "/amul.jpg", "/pista.jpg", "/butter.jpg"]);
addGenerated("Healthy Foods", "healthy-foods", ["/12.jpg", "/4.jpg", "/10.jpg", "/coco2.jpg", "/fish.jpg", "/meat1.jpg", "/chik.jpg", "/rice2.jpg", "/butter.jpg", "/2.jpg", "/broccoli.jpg", "/corn1.jpg"]);
addGenerated("Vitamin Items", "vitamin-items", ["/kaju.jpg", "/apple.jpg", "/walnuts.jpg", "/badam.jpg", "/palak.jpg", "/corn1.jpg", "/broccoli.jpg", "/coco2.jpg", "/fish.jpg", "/dates.jpg", "/egg.jpg", "/kismis.jpg"]);

// Push specific homepage products to master list as well so they are queryable by ID
allProducts.push(...featuredGroceryProducts);
allProducts.push(...discountFeaturedProducts);
allProducts.push(...discountProducts);
allProducts.push(...trendingProducts);

// Global display names for all categories in the system
export const categoryDisplayNames = {
  // Sidebar categories
  "breakfast-dairy": "Breakfast & Dairy",
  "meats-seafood": "Meats & Seafood",
  "breads-bakery": "Breads & Bakery",
  "chips-snacks": "Chips & Snacks",
  "biscuits-snacks": "Biscuits & Snacks",
  "frozen-foods": "Frozen Foods",
  "grocery-staples": "Grocery & Staples",
  "other-items": "Other Items",
  "beverages": "Beverages",
  "fruits-vegetables": "Fruits & Vegetables",
  "household-needs": "Household Needs",

  // Brand/Slider categories
  "tata-sampann": "Tata Sampann",
  "aashirvaad": "Aashirvaad",
  "maggie": "Maggie",
  "amul-taaza": "Amul Taaza",
  "cold-drink": "Cold Drink",
  "daawat-rice": "Daawat Rice",
  "tea": "Tea",
  "masala": "Masala",
  "organic-vegetable": "Organic Vegetable",
  "shampoo": "Shampoo",
  "organic-fruits": "Organic Fruits",
  "non-veg": "Non Veg",

  // Tab categories
  "diet-foods": "Diet Foods",
  "healthy-foods": "Healthy Foods",
  "vitamin-items": "Vitamin Items"
};

// Derived categories lookup
export const categoryProductsData = {};
Object.keys(categoryDisplayNames).forEach(slug => {
  categoryProductsData[slug] = [];
});

allProducts.forEach(product => {
  if (categoryProductsData[product.category]) {
    categoryProductsData[product.category].push(product);
  }
});