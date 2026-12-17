import { useEffect, useState, useCallback } from "react";
import axios from "axios";

import { FiPlus, FiGift, FiRefreshCw } from "react-icons/fi";

import { useCart } from "../context/CartContext";

import "../styles/gift.css";

const API_URL = (
  process.env.REACT_APP_API_URL ||
  "https://ph-logs-backend.onrender.com"
).replace(/\/$/, "");


const GiftSkeleton = () => (
  <div className="gift-grid">
    {Array.from({ length: 6 }).map((_, index) => (
      <div className="gift-card gift-skeleton-card" key={index}>

        {/* Image skeleton */}
        <div className="gift-image skeleton" />

        {/* Product details */}
        <div className="gift-details">

          <div className="skeleton gift-category-skeleton" />

          <div className="skeleton gift-name-skeleton" />

          <div className="gift-card-bottom">

            <div className="gift-price">
              <div className="skeleton gift-price-label-skeleton" />
              <div className="skeleton gift-price-skeleton" />
            </div>

            <div className="skeleton gift-button-skeleton" />

          </div>

        </div>
      </div>
    ))}
  </div>
);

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
  <GiftSkeleton />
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
