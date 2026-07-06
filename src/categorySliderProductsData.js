const adjectives = ["Best", "Fresh", "Pure", "Daily", "Royal", "Tasty", "Quality", "Premium", "Organic", "Classic"];
// generateProducts — ab yeh "images" ko ARRAY maan ke chalta hai
// Parameters:
//   categoryName → category ka naam (jaise "Maggie")
//   images       → images ka ARRAY hona chahiye, jaise ["/3.jpg", "/3b.jpg"]
function generateProducts(categoryName, images) {
  const products = [];
  // ab "i < images.length" hai — matlab jitni images utne hi products banenge
  for (let i = 0; i < images.length; i++) {

    const adj = adjectives[i % adjectives.length];

    products.push({
      id: `${categoryName}-${i}`,               
      name: `${adj} ${categoryName} Item ${i}`,  
      weight: "500g Pack",                       
      price: Math.floor(Math.random() * 80) + 20,
      oldPrice: 36,
      discount: "25% Off",
      // ab "image: images[i]" hai — matlab har product ko array ke us index wali image milegi
      image: images[i],
    });
  }

  return products;
}

export const categorySliderProductsData = {
  "tata-sampann": generateProducts("Tata Sampann", ["/1.jpg"]),
  "aashirvaad": generateProducts("Aashirvaad", ["/2.jpg"]),
  "maggie": generateProducts("Maggie", ["/3.jpg"]),
  "amul-taaza": generateProducts("Amul Taaza", ["/4.jpg"]),
  "cold-drink": generateProducts("Cold Drink", ["/15.jpg"]),
  "daawat-rice": generateProducts("Daawat Rice", ["/7.jpg"]),
  "tea": generateProducts("Tea", ["/8.jpg"]),
  "masala": generateProducts("Masala", ["/9.jpg"]),
  "organic-vegetable": generateProducts("Organic Vegetable", ["/10.jpg"]),
  "shampoo": generateProducts("Shampoo", ["/11.jpg"]),
  "organic-fruits": generateProducts("Organic Fruits", ["/12.jpg"]),
  "non-veg": generateProducts("Non Veg", ["/13.jpg"]),
};

// Slug → Display Name mapping (isme koi change nahi, ye sahi hai)
export const categorySliderDisplayNames = {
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