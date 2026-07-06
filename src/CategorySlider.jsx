import { useEffect, useRef } from 'react';
// useEffect -> component mount hone par side-effect chalane ke liye (yaha auto-slide timer start karne ke liye)
// useRef -> aisi value store karne ke liye jo change ho lekin re-render trigger na kare
// (DOM element access karne ke liye bhi use hota hai)

import { useNavigate } from 'react-router-dom';
// Programmatically kisi doosre route/page par navigate karne ke liye (button click jaisa, but JS se)

import './CategorySlider.css';
// Styling file

const categories = [
  { name: 'Tata Sampann', slug: 'tata-sampann', img: '/1.jpg' },
  { name: 'Aashirvaad', slug: 'aashirvaad', img: '/2.jpg' },
  { name: 'Maggie', slug: 'maggie', img: '/3.jpg' },
  { name: 'Amul Taaza', slug: 'amul-taaza', img: '/4.jpg' },
  { name: 'Cold Drink', slug: 'cold-drink', img: '/15.jpg' },
  { name: 'Daawat Rice', slug: 'daawat-rice', img: '/7.jpg' },
  { name: 'Tea', slug: 'tea', img: '/8.jpg' },
  { name: 'Masala', slug: 'masala', img: '/9.jpg' },
  { name: 'Organic Vegetable', slug: 'organic-vegetable', img: '/10.jpg' },
  { name: 'Shampoo', slug: 'shampoo', img: '/11.jpg' },
  { name: 'Organic Fruits', slug: 'organic-fruits', img: '/12.jpg' },
  { name: 'Non Veg', slug: 'non-veg', img: '/13.jpg' },
];
// Yeh static array hai jisme har category ka:
// name -> UI par dikhne wala naam
// slug -> URL-friendly naam (route ke liye)
// img -> image ka path

const allCards = [...categories, ...categories];
// IMPORTANT TRICK: categories array ko DUPLICATE karke double kar diya
// Total 12 categories thi, ab allCards mein 24 items hain (same 12, do baar)
// Yeh isliye kiya gaya hai taaki jab slider end tak pahunche aur "reset" ho,
// toh user ko koi jhatka/gap na dikhe (infinite loop jaisa illusion banta hai)

export default function CategorySlider() {
  const navigate = useNavigate();
  // Navigate function ready hai category click par redirect karne ke liye

  const trackRef = useRef(null);
  // Yeh ref us <div> ko point karega jisme saare cards hain (cs-track)
  // Isse hum directly DOM manipulate kar payenge (transform apply karne ke liye)

  const indexRef = useRef(0);
  // Current slide index track karta hai
  // useState nahi use kiya kyunki isse re-render nahi chahiye, sirf value yaad rakhni hai

  const slidingRef = useRef(false);
  // Flag hai jo batata hai ki abhi slide animation chal rahi hai ya nahi
  // Isse overlapping animations (double slide ek saath) rokte hain

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // Agar track DOM mein exist nahi karta (safety check), toh kuch mat karo

    const slideNext = () => {
      // Yeh function ek slide aage badhata hai

      if (slidingRef.current) return;
      // Agar pehle se koi animation chal rahi hai, toh naya slide start mat karo
      // (isse animation "jump" nahi karegi)

      slidingRef.current = true;
      // Animation start hone ka flag set kar do

      indexRef.current += 1;
      // Index ko 1 se badhao (agla card dikhane ke liye)

      track.style.transition = 'transform 0.8s ease-in-out';
      // CSS transition set kiya - smooth sliding effect ke liye (0.8 second mein slide hoga)

      const cardEl = track.children[0];
      // Track ke andar pehla card element pakdo

      const cardWidth = cardEl.offsetWidth + 20;
      // Us card ki actual width nikalo + 20px gap (margin/gap jo cards ke beech hoga)
      // Yeh isliye zaroori hai kyunki responsive design mein card ki width fix nahi hoti

      track.style.transform = `translateX(-${indexRef.current * cardWidth}px)`;
      // Yeh hi "sliding" effect create karta hai

      setTimeout(() => {
        // 800ms (transition duration ke barabar) baad yeh check chalega

        if (indexRef.current >= categories.length) {

          indexRef.current = 0;

          track.style.transition = 'none';
          // Transition hata do (taaki reset "jump" jaisa lage, smooth slide na ho)

          track.style.transform = `translateX(0px)`;
          // Track ko wapas starting position par le aao
          // Kyunki duplicate cards same hi hain, user ko pata nahi chalega ki reset hua hai
          // (yeh hi infinite loop ka illusion hai)
        }

        slidingRef.current = false;
      }, 800);
    };

    const timer = setInterval(slideNext, 3500);
    // Har 3.5 second mein automatically slideNext() call hoga
    // Matlab carousel apne aap chalta rahega

    return () => clearInterval(timer);
    // Cleanup function: jab component unmount ho (page se hat jaye)
    // toh timer ko band kar do, warna memory leak / error aayega
  }, []);

  const handleCategoryClick = (slug) => {
    navigate(`/category-slider/${slug}`);
    // Jis category par click hoga, uske slug ke hisaab se
    // route change ho jayega, jaise "/category-slider/tata-sampann"
  };

  return (
    <div className="cs-section">
      <div className="cs-viewport">
        {/* Yeh ek "window" hai jisme sirf limited cards dikhte hain (overflow hidden CSS se) */}

        <div className="cs-track" ref={trackRef}>
          {/* Yeh actual sliding element hai - iske transform se hi sliding hoti hai */}

          {allCards.map((cat, i) => (

            <div
              className="cs-card"
              key={i}

              onClick={() => handleCategoryClick(cat.slug)}
              // Click karne par us category ke page par le jayega

              style={{ cursor: 'pointer' }}
            >
              <div className="cs-img-wrap">
                <img src={cat.img} alt={cat.name} />
              </div>
              <p className="cs-name">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}