import "./productsData.css";
import { useState, useEffect } from "react";



export const productTabs = ["Frozen Foods", "Diet Foods", "Healthy Foods", "Vitamin Items"];

export const productsByTab = {
  "Frozen Foods": [
    { name: "Details Profitable business makes your profit", weight: "500g Pack", price: 29, oldPrice: 36, discount: "25% Off", image: "/1.jpg" },
    { name: "Firebase business makes your profit", weight: "500g Pack", price: 50, oldPrice: 36, discount: "25% Off", image: "/fries.jpg" },
    { name: "Netlyfy business makes your profit", weight: "500g Pack", price: 19, oldPrice: 36, discount: "25% Off", image: "/meat.jpg" },
    { name: "Details business makes your profit", weight: "500g Pack", price: 90, oldPrice: 36, discount: "25% Off", image: "/4.jpg" },
    { name: "Profitable business makes your profit", weight: "500g Pack", price: 30, oldPrice: 36, discount: "25% Off", image: "/br.jpg" },
    { name: "Valuable business makes your profit", weight: "500g Pack", price: 16, oldPrice: 36, discount: "25% Off", image: "/idli.jpg" },
    { name: "Quaker Oats business makes your profit", weight: "500g Pack", price: 22, oldPrice: 36, discount: "25% Off", image: "/pea.png" },
    { name: "Soft drinks business makes your profit", weight: "500g Pack", price: 18, oldPrice: 36, discount: "25% Off", image: "/corn.jpg" },
    { name: "Cheez-It business makes your profit", weight: "500g Pack", price: 25, oldPrice: 36, discount: "25% Off", image: "/momo.jpg" },
    { name: "Cerelac business makes your profit", weight: "500g Pack", price: 28, oldPrice: 36, discount: "25% Off", image: "/Blueberry.jpg" },
    { name: "Pumpkin Spice business makes your profit", weight: "500g Pack", price: 20, oldPrice: 36, discount: "25% Off", image: "/strawberry.jpg" },
    { name: "Apple Juice business makes your profit", weight: "500g Pack", price: 17, oldPrice: 36, discount: "25% Off", image: "/bhindi.jpg" },
  ],
  "Diet Foods": [
    { name: "Muesli Healthy Start Every Morning", weight: "500g Pack", price: 22, oldPrice: 30, discount: "20% Off", image: "/muesli.jpg" },
    { name: "Diet Granola business makes your profit", weight: "500g Pack", price: 24, oldPrice: 30, discount: "20% Off", image: "/100.jpg" },
    { name: "Diet Bread business makes your profit", weight: "500g Pack", price: 26, oldPrice: 32, discount: "20% Off", image: "/oats.jpg" },
    { name: "Diet Snack business makes your profit", weight: "500g Pack", price: 18, oldPrice: 25, discount: "20% Off", image: "/flax.jpg" },
    { name: "Diet Juice business makes your profit", weight: "500g Pack", price: 21, oldPrice: 28, discount: "20% Off", image: "/chia.jpg" },
    { name: "Diet Salad business makes your profit", weight: "500g Pack", price: 23, oldPrice: 29, discount: "20% Off", image: "/olive.jpg" },
    { name: "Diet Soup business makes your profit", weight: "500g Pack", price: 19, oldPrice: 26, discount: "20% Off", image: "/rice2.jpg" },
    { name: "Diet Cereal business makes your profit", weight: "500g Pack", price: 27, oldPrice: 33, discount: "20% Off", image: "/seed.jpg" },
    { name: "Diet Cracker business makes your profit", weight: "500g Pack", price: 20, oldPrice: 27, discount: "20% Off", image: "/tele.jpg" },
    { name: "Diet Yogurt business makes your profit", weight: "500g Pack", price: 25, oldPrice: 31, discount: "20% Off", image: "/amul.jpg" },
    { name: "Diet Smoothie business makes your profit", weight: "500g Pack", price: 28, oldPrice: 34, discount: "20% Off", image: "/pista.jpg" },
    { name: "Diet Mix business makes your profit", weight: "500g Pack", price: 24, oldPrice: 30, discount: "20% Off", image: "/butter.jpg" },
  ],
  "Healthy Foods": [
    { name: "Healthy Almonds business makes your profit", weight: "500g Pack", price: 26, oldPrice: 34, discount: "22% Off", image: "/12.jpg" },
    { name: "Healthy Walnuts business makes your profit", weight: "500g Pack", price: 28, oldPrice: 34, discount: "22% Off", image: "/4.jpg" },
    { name: "Healthy Quinoa business makes your profit", weight: "500g Pack", price: 32, oldPrice: 40, discount: "22% Off", image: "/10.jpg" },
    { name: "Healthy Oats business makes your profit", weight: "500g Pack", price: 24, oldPrice: 30, discount: "22% Off", image: "/coco2.jpg" },
    { name: "Healthy Honey business makes your profit", weight: "500g Pack", price: 35, oldPrice: 42, discount: "22% Off", image: "/fish.jpg" },
    { name: "Healthy Seeds business makes your profit", weight: "500g Pack", price: 22, oldPrice: 28, discount: "22% Off", image: "/meat1.jpg" },
    { name: "Healthy Berries business makes your profit", weight: "500g Pack", price: 30, oldPrice: 38, discount: "22% Off", image: "/chik.jpg" },
    { name: "Healthy Greens business makes your profit", weight: "500g Pack", price: 27, oldPrice: 33, discount: "22% Off", image: "/rice2.jpg" },
    { name: "Healthy Spread business makes your profit", weight: "500g Pack", price: 29, oldPrice: 36, discount: "22% Off", image: "/butter.jpg" },
    { name: "Healthy Bars business makes your profit", weight: "500g Pack", price: 21, oldPrice: 27, discount: "22% Off", image: "/2.jpg" },
    { name: "Healthy Milk business makes your profit", weight: "500g Pack", price: 23, oldPrice: 29, discount: "22% Off", image: "/broccoli.jpg" },
    { name: "Healthy Mix business makes your profit", weight: "500g Pack", price: 31, oldPrice: 39, discount: "22% Off", image: "/corn1.jpg" },
  ],
  "Vitamin Items": [
    { name: "Vitamin C Tablets business makes your profit", weight: "500g Pack", price: 35, oldPrice: 45, discount: "18% Off", image: "/kaju.jpg" },
    { name: "Vitamin D Drops business makes your profit", weight: "500g Pack", price: 38, oldPrice: 45, discount: "18% Off", image: "/apple.jpg" },
    { name: "Multivitamin business makes your profit", weight: "500g Pack", price: 42, oldPrice: 52, discount: "18% Off", image: "/walnuts.jpg" },
    { name: "Vitamin B12 business makes your profit", weight: "500g Pack", price: 36, oldPrice: 44, discount: "18% Off", image: "/badam.jpg" },
    { name: "Calcium Tablets business makes your profit", weight: "500g Pack", price: 33, oldPrice: 41, discount: "18% Off", image: "/palak.jpg" },
    { name: "Iron Supplements business makes your profit", weight: "500g Pack", price: 39, oldPrice: 48, discount: "18% Off", image: "/corn1.jpg" },
    { name: "Omega 3 Capsules business makes your profit", weight: "500g Pack", price: 45, oldPrice: 55, discount: "18% Off", image: "/broccoli.jpg" },
    { name: "Zinc Tablets business makes your profit", weight: "500g Pack", price: 34, oldPrice: 42, discount: "18% Off", image: "/coco2.jpg" },
    { name: "Vitamin E Capsules business makes your profit", weight: "500g Pack", price: 37, oldPrice: 46, discount: "18% Off", image: "/fish.jpg" },
    { name: "Probiotics business makes your profit", weight: "500g Pack", price: 41, oldPrice: 50, discount: "18% Off", image: "/dates.jpg" },
    { name: "Biotin Tablets business makes your profit", weight: "500g Pack", price: 32, oldPrice: 40, discount: "18% Off", image: "/egg.jpg" },
    { name: "Vitamin Mix business makes your profit", weight: "500g Pack", price: 40, oldPrice: 49, discount: "18% Off", image: "/kismis.jpg" },
  ],
};