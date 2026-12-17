// import { useEffect } from "react";
// import { FiPlus } from "react-icons/fi";

// import { useCart } from "../context/CartContext";

// import "../styles/gift.css";

// const gifts = [
//   {
//     id: 1,
//     name: "Netflix Gift Card",
//     category: "Entertainment",
//     price: 15000,
//     image: "https://placehold.co/400x300/171717/ffffff?text=Netflix+Gift+Card",
//   },
//   {
//     id: 2,
//     name: "Steam Gift Card",
//     category: "Gaming",
//     price: 12000,
//     image: "https://placehold.co/400x300/171717/ffffff?text=Steam+Gift+Card",
//   },
//   {
//     id: 3,
//     name: "Google Play Gift Card",
//     category: "Digital Gift",
//     price: 10000,
//     image: "https://placehold.co/400x300/171717/ffffff?text=Google+Play",
//   },
//   {
//     id: 4,
//     name: "Apple Gift Card",
//     category: "Digital Gift",
//     price: 20000,
//     image: "https://placehold.co/400x300/171717/ffffff?text=Apple+Gift+Card",
//   },
//   {
//     id: 5,
//     name: "Amazon Gift Card",
//     category: "Shopping",
//     price: 18000,
//     image: "https://placehold.co/400x300/171717/ffffff?text=Amazon+Gift+Card",
//   },
//   {
//     id: 6,
//     name: "Spotify Gift Card",
//     category: "Entertainment",
//     price: 8000,
//     image: "https://placehold.co/400x300/171717/ffffff?text=Spotify+Gift+Card",
//   },
// ];

// export default function Gift() {
//   const { addToCart } = useCart();

//   useEffect(() => {
//     document.title = "Gifts - PH Logs";
//   }, []);

//   return (
//     <div className="gift-page">

//       <div className="gift-header">
//         <div>
//           <h1>Gifts</h1>
//           <p>
//             Discover and send digital gift cards
//             to friends and loved ones.
//           </p>
//         </div>
//       </div>

//       <div className="gift-section-header">
//         <div>
//           <h3>Available Gifts</h3>
//           <p>Choose a gift you would love to send</p>
//         </div>

//         <span className="gift-count">
//           {gifts.length} Products
//         </span>
//       </div>

//       <div className="gift-grid">
//         {gifts.map((gift) => (
//           <div className="gift-card" key={gift.id}>

//             <div className="gift-image">
//               <img
//                 src={gift.image}
//                 alt={gift.name}
//               />
//             </div>

//             <div className="gift-details">
//               <span className="gift-category">
//                 {gift.category}
//               </span>

//               <h4>{gift.name}</h4>

//               <div className="gift-card-bottom">
//                 <div className="gift-price">
//                   <span>Price</span>
//                   <h3>
//                     ₦{gift.price.toLocaleString("en-NG")}
//                   </h3>
//                 </div>

//                 <button
//                   className="add-cart-button"
//                   onClick={() => addToCart(gift)}
//                 >
//                   <FiPlus />
//                   Add
//                 </button>
//               </div>
//             </div>

//           </div>
//         ))}
//       </div>

//     </div>
//   );
// }



import { useEffect, useState, useCallback } from "react";
import axios from "axios";

import { FiPlus, FiGift, FiRefreshCw } from "react-icons/fi";

import { useCart } from "../context/CartContext";

import "../styles/gift.css";

const API_URL = (
  process.env.REACT_APP_API_URL ||
  "https://ph-logs-backend.onrender.com"
).replace(/\/$/, "");

export default function Gift() {
  const { addToCart } = useCart();

  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Gifts - PH Logs";
  }, []);

  // Fetch active gifts from backend
  const fetchGifts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/api/gifts`
      );

      const data = response.data;

      const products = Array.isArray(data)
        ? data
        : data.gifts || data.data || [];

      // Prepare products for CartContext
      const formattedGifts = products.map((gift) => ({
        ...gift,
        id: gift._id || gift.id,
        price: Number(gift.price),
      }));

      setGifts(formattedGifts);
    } catch (err) {
      console.error("Gift fetching error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load gifts. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGifts();
  }, [fetchGifts]);

  return (
    <div className="gift-page">

      {/* Page Header */}
      <div className="gift-header">
        <div>
          <h1>Gifts</h1>

          <p>
            Discover and send digital gift cards
            to friends and loved ones.
          </p>
        </div>
      </div>

      {/* Products Heading */}
      <div className="gift-section-header">
        <div>
          <h3>Available Gifts</h3>

          <p>
            Choose a gift you would love to send
          </p>
        </div>

        <span className="gift-count">
          {gifts.length} Products
        </span>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="gift-empty">
          <FiGift size={35} />
          <p>Loading available gifts...</p>
        </div>
      ) : error ? (

        /* Error */
        <div className="gift-empty">
          <p>{error}</p>

          <button
            type="button"
            onClick={fetchGifts}
            className="add-cart-button"
          >
            <FiRefreshCw />
            Try Again
          </button>
        </div>

      ) : gifts.length === 0 ? (

        /* Empty Products */
        <div className="gift-empty">
          <FiGift size={40} />

          <h3>No gifts available</h3>

          <p>
            New digital gift cards will appear here
            once they become available.
          </p>
        </div>

      ) : (

        /* Gift Products */
        <div className="gift-grid">

          {gifts.map((gift) => (

            <div
              className="gift-card"
              key={gift.id}
            >

              <div className="gift-image">
                <img
                  src={
                    gift.image ||
                    "https://placehold.co/400x300?text=Gift+Card"
                  }
                  alt={gift.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/400x300?text=Gift+Card";
                  }}
                />
              </div>

              <div className="gift-details">

                <span className="gift-category">
                  {gift.category}
                </span>

                <h4>{gift.name}</h4>

                <div className="gift-card-bottom">

                  <div className="gift-price">
                    <span>Price</span>

                    <h3>
                      ₦{gift.price.toLocaleString("en-NG")}
                    </h3>
                  </div>

                  <button
                    type="button"
                    className="add-cart-button"
                    onClick={() => addToCart(gift)}
                  >
                    <FiPlus />
                    Add
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}
