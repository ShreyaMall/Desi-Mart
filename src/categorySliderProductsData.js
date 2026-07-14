// adjectives array — product ke naam mein variety laane ke liye
// jaise "Best Maggie Item 0", "Fresh Maggie Item 1" etc.
const adjectives = [
  "Best", "Fresh", "Pure", "Daily", "Royal",
  "Tasty", "Quality", "Premium", "Organic", "Classic"
];

// generateProducts — ek helper function jo automatically products ka array banata hai
// Parameters:
//   slug         → URL-friendly unique id prefix, jaise "organic-fruits"
//   categoryName → display naam, jaise "Organic Fruits" (page heading mein aata hai)
//   images       → images ka array, jaise ["/12.jpg", "/anar.jpg"]
//                  jitni images, utne products banengen automatically
function generateProducts(slug, categoryName, images) {
  const products = []; // khali array — isme products push karte jayenge

  for (let i = 0; i < images.length; i++) {
    // i < images.length — matlab jitni images hain utne loop chalega
    // agar 3 images hain to 3 products banenge

    const adj = adjectives[i % adjectives.length];
    // i % adjectives.length — modulo use kiya hai taaki adjectives cycle karte rahe
    // agar images 10 se zyada hain to adjectives repeat honge (0,1,2...9,0,1,2...)

    products.push({
      id: `${slug}-${i}`,
      //  Unique ID — slug + index se banta hai
      // jaise "organic-fruits-0", "organic-fruits-1"
      // slug use kiya (categoryName nahi) kyunki slug mein spaces nahi hote
      // yeh ID CartContext mein product match karne ke liye use hoti hai

      name: `${adj} ${categoryName} Item ${i}`,
      // product ka display naam — adjective + categoryName + index
      // jaise "Best Organic Fruits Item 0", "Fresh Organic Fruits Item 1"

      weight: "500g Pack",
      // sabhi products ka weight same rakha hai (placeholder data hai)

      price: Math.floor(Math.random() * 80) + 20,
      // random price generate hoti hai — 20 se 100 ke beech
      // Math.random() → 0 to 1 ke beech decimal
      // * 80 → 0 to 80
      // Math.floor() → decimal hata ke integer banao
      // + 20 → minimum price 20 ensure karta hai

      oldPrice: 36,
      // original/strikethrough price — sabhi ke liye same (placeholder)

      discount: "25% Off",
      // discount badge text — product card pe dikhta hai

      image: images[i],
      // array ki i-th image — har product ko alag image milti hai
      // pehle product ko images[0], doosre ko images[1] etc.
    });
  }

  return products;
  // products ka complete array return karo
}

// categorySliderProductsData — main lookup object (key-value store)
// Key   → URL slug (jaise "organic-fruits") — URL se match karta hai
// Value → us category ke products ka array (generateProducts se bana)
//
// Flow:
// URL /category-slider/organic-fruits
//          ↓
// useParams() → categoryName = "organic-fruits"
//          ↓
// categorySliderProductsData["organic-fruits"]
//          ↓
// generateProducts se bane products CategorySliderPage pe dikhte hain
export const categorySliderProductsData = {
  "tata-sampann":      generateProducts("tata-sampann",      "Tata Sampann",      ["/1.jpg"]),
  "aashirvaad":        generateProducts("aashirvaad",        "Aashirvaad",        ["/2.jpg"]),
  "maggie":            generateProducts("maggie",            "Maggie",            ["/3.jpg"]),
  "amul-taaza":        generateProducts("amul-taaza",        "Amul Taaza",        ["/4.jpg"]),
  "cold-drink":        generateProducts("cold-drink",        "Cold Drink",        ["/15.jpg"]),
  "daawat-rice":       generateProducts("daawat-rice",       "Daawat Rice",       ["/7.jpg"]),
  "tea":               generateProducts("tea",               "Tea",               ["/8.jpg"]),
  "masala":            generateProducts("masala",            "Masala",            ["/9.jpg"]),
  "organic-vegetable": generateProducts("organic-vegetable", "Organic Vegetable", ["/10.jpg"]),
  "shampoo":           generateProducts("shampoo",           "Shampoo",           ["/11.jpg"]),
  "organic-fruits":    generateProducts("organic-fruits",    "Organic Fruits",    ["/12.jpg"]),
  "non-veg":           generateProducts("non-veg",           "Non Veg",           ["/13.jpg"]),
};

// categorySliderDisplayNames — sirf page heading ke liye mapping
// Problem: URL mein "organic-fruits" hota hai (lowercase, hyphen)
//          lekin page pe "Organic Fruits" (readable) dikhana hota hai
// Solution: yeh object URL slug ko readable naam se map karta hai
//
// CategorySliderPage mein aise use hota hai:
// const displayName = categorySliderDisplayNames[categoryName] || "Category";
// → "organic-fruits" → "Organic Fruits" (heading mein dikhega)
export const categorySliderDisplayNames = {
  "tata-sampann":      "Tata Sampann",
  "aashirvaad":        "Aashirvaad",
  "maggie":            "Maggie",
  "amul-taaza":        "Amul Taaza",
  "cold-drink":        "Cold Drink",
  "daawat-rice":       "Daawat Rice",
  "tea":               "Tea",
  "masala":            "Masala",
  "organic-vegetable": "Organic Vegetable",
  "shampoo":           "Shampoo",
  "organic-fruits":    "Organic Fruits",
  "non-veg":           "Non Veg",
};