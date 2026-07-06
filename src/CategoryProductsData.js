const adjectives = ["Best", "Fresh", "Pure", "Daily", "Royal", "Tasty", "Quality", "Premium", "Organic", "Classic"];

// categoryName -> product ka naam banane ke liye
// slug -> unique id banane ke liye
// images -> ek ARRAY of image paths, jitni images doge utne hi products banenge
function generateProducts(categoryName, slug, images) {
  const products = [];
  for (let i = 0; i < images.length; i++) {
    const adj = adjectives[i % adjectives.length];

    // Rating 3.0 se 5.0 ke beech RANDOM (har product ki alag rating)
    const rating = Number((Math.random() * 2 + 3).toFixed(1));
    // Review count bhi random — 5 se 150 ke beech
    const reviewCount = Math.floor(Math.random() * 145) + 5;

    products.push({
      id: `${slug}-${i}`,
      name: `${adj} ${categoryName} Item ${i}`,
      weight: "500g Pack",
      price: Math.floor(Math.random() * 80) + 20,
      oldPrice: 36,
      discount: "25% Off",
      image: images[i],
      rating: rating,
      reviewCount: reviewCount,
    });
  }
  return products;
}

export const categoryProductsData = {
  // Sidebar categories
  "breakfast-dairy": generateProducts("Breakfast & Dairy", "breakfast-dairy", ["/amul.jpg"]),
  "meats-seafood": generateProducts("Meats & Seafood", "meats-seafood", ["/meat.jpg"]),
  "breads-bakery": generateProducts("Breads & Bakery", "breads-bakery", ["/cake.jpg"]),
  "chips-snacks": generateProducts("Chips & Snacks", "chips-snacks", ["/bingo.jpg"]),
  "medical-healthcare": generateProducts("Medical Healthcare", "medical-healthcare", ["/milk.jpg"]),
  "biscuits-snacks": generateProducts("Biscuits & Snacks", "biscuits-snacks", ["/brown1.jpg"]),
  "frozen-foods": generateProducts("Frozen Foods", "frozen-foods", ["/fries.jpg"]),
  "grocery-staples": generateProducts("Grocery & Staples", "grocery-staples", ["/maska.jpg"]),
  "other-items": generateProducts("Other Items", "other-items", ["/melody.jpg"]),
  "beverages": generateProducts("Beverages", "beverages", ["/coco.jpg"]),
  "fruits-vegetables": generateProducts("Fruits & Vegetables", "fruits-vegetables", ["/anar.jpg"]),
  "household-needs": generateProducts("Household Needs", "household-needs", ["/muesli.jpg"]),

  // CategorySlider categories
  "tata-sampann": generateProducts("Tata Sampann", "tata-sampann", ["/1.jpg"]),
  "aashirvaad": generateProducts("Aashirvaad", "aashirvaad", ["/2.jpg"]),
  "maggie": generateProducts("Maggie", "maggie", [
    "/3.jpg", "/maggie1.jpg", "/maggie2.jpg", "/maggie3.jpg",
    "/maggie4.jpg", "/maggie5.jpg", "/maggie6.jpg", "/maggie7.jpg",
  ]),
  "amul-taaza": generateProducts("Amul Taaza", "amul-taaza", ["/4.jpg"]),
  "cold-drink": generateProducts("Cold Drink", "cold-drink", ["/15.jpg"]),
  "daawat-rice": generateProducts("Daawat Rice", "daawat-rice", ["/7.jpg"]),
  "tea": generateProducts("Tea", "tea", ["/8.jpg"]),
  "masala": generateProducts("Masala", "masala", ["/9.jpg"]),
  "organic-vegetable": generateProducts("Organic Vegetable", "organic-vegetable", ["/10.jpg"]),
  "shampoo": generateProducts("Shampoo", "shampoo", ["/11.jpg"]),
  "organic-fruits": generateProducts("Organic Fruits", "organic-fruits", ["/12.jpg"]),
  "non-veg": generateProducts("Non Veg", "non-veg", ["/13.jpg"]),
};

export const categoryDisplayNames = {
  "breakfast-dairy": "Breakfast & Dairy",
  "meats-seafood": "Meats & Seafood",
  "breads-bakery": "Breads & Bakery",
  "chips-snacks": "Chips & Snacks",
  "medical-healthcare": "Medical Healthcare",
  "biscuits-snacks": "Biscuits & Snacks",
  "frozen-foods": "Frozen Foods",
  "grocery-staples": "Grocery & Staples",
  "other-items": "Other Items",
  "beverages": "Beverages",
  "fruits-vegetables": "Fruits & Vegetables",
  "household-needs": "Household Needs",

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
};