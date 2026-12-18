// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// import {
//   FiArrowLeft,
//   FiCheckCircle,
//   FiCreditCard,
//   FiGift,
//   FiMail,
//   FiMessageSquare,
//   FiShield,
//   FiUser,
//   FiAlertCircle,
//   FiMapPin,
// } from "react-icons/fi";

// import { useCart } from "../context/CartContext";
// import { useBalance } from "../context/BalanceContext";

// import "../styles/checkout.css";

// const API_URL = process.env.REACT_APP_API_URL;

// const Checkout = () => {
//   const navigate = useNavigate();

//   const {
//     cart,
//     cartCount,
//     cartTotal,
//     clearCart,
//   } = useCart();

//   const {
//     balance,
//     formattedBalance,
//     loadingBalance,
//     refreshBalance,
//   } = useBalance();

//   const [formData, setFormData] = useState({
//     senderEmail: "",
//     recipientName: "",
//     recipientEmail: "",
//     recipientAddress: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const deliveryFee = 0;
//   const total = Number(cartTotal) + deliveryFee;

//   const walletBalance = Number(balance) || 0;
//   const sufficientBalance = walletBalance >= total;

//   const formatPrice = (amount) =>
//     new Intl.NumberFormat("en-NG", {
//       style: "currency",
//       currency: "NGN",
//       minimumFractionDigits: 2,
//     }).format(Number(amount) || 0);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     if (error) setError("");
//   };

//   // ========================================
//   // PROCESS GIFT PAYMENT
//   // ========================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");

//     if (!cart.length) {
//       setError("Your cart is empty.");
//       return;
//     }

//     if (
//       !formData.senderEmail.trim() ||
//       !formData.recipientName.trim() ||
//       !formData.recipientEmail.trim() ||
//       !formData.recipientAddress.trim()
//     ) {
//       setError("Please complete all required fields.");
//       return;
//     }

//     if (loadingBalance) {
//       setError("Please wait while your wallet balance loads.");
//       return;
//     }

//     if (!sufficientBalance) {
//       setError(
//         "Insufficient main wallet balance. Please fund your wallet to continue."
//       );
//       return;
//     }

//     const token = localStorage.getItem("token");

//     if (!token) {
//       setError("Your session has expired. Please log in again.");
//       return;
//     }

//     setLoading(true);

//     try {
//       // Send only product IDs and quantities.
//       // Backend retrieves and validates actual prices.

//       const orderPayload = {
//         items: cart.map((item) => ({
//           productId: item.id || item._id,
//           quantity: Number(item.quantity) || 1,
//         })),

//         senderEmail: formData.senderEmail.trim(),
//         recipientName: formData.recipientName.trim(),
//         recipientEmail: formData.recipientEmail.trim(),
//         recipientAddress: formData.recipientAddress.trim(),
//         message: formData.message.trim(),
//       };

//       const response = await axios.post(
//         `${API_URL}/api/gifts/orders`,
//         orderPayload,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (
//         !response.data.success ||
//         !response.data.order ||
//         response.data.order.paymentStatus !== "successful"
//       ) {
//         throw new Error(
//           response.data.message ||
//           "Payment could not be confirmed."
//         );
//       }

//    const confirmedOrder = response.data.order;

// // Refresh wallet balance after successful payment.
// await refreshBalance();

// // Clear purchased products from cart.
// clearCart();

// // Navigate to order confirmation.
// navigate("/gift/order-confirmation", {
//     replace: true,
//     state: {
//         order: confirmedOrder,
//     },
// });

//     } catch (err) {
//       console.error("Gift checkout error:", err);

//       setError(
//         err.response?.data?.message ||
//         err.message ||
//         "Unable to process your gift order. Please try again."
//       );

//     } finally {
//       setLoading(false);
//     }
//   };

//   // ========================================
//   // EMPTY CART
//   // ========================================

//   if (!cart.length) {
//     return (
//       <div className="checkout-page">
//         <div className="checkout-empty">
//           <FiGift size={42} />

//           <h2>Your cart is empty</h2>

//           <p>
//             Add some gifts before proceeding to checkout.
//           </p>

//           <Link to="/gift" className="checkout-back-button">
//             Explore Gifts
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   // ========================================
//   // CHECKOUT PAGE
//   // ========================================

//   return (
//     <div className="checkout-page">
//       <div className="checkout-container">

//         <Link to="/gift" className="checkout-back-link">
//           <FiArrowLeft />
//           Continue Shopping
//         </Link>

//         <div className="checkout-heading">
//           <div>
//             <h1>Checkout</h1>
//             <p>Complete your gift order securely.</p>
//           </div>

//           <div className="checkout-secure">
//             <FiShield />
//             Secure Checkout
//           </div>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <div className="checkout-layout">

//             <div className="checkout-main">

//               {/* Recipient Information */}

//               <section className="checkout-section">
//                 <div className="checkout-section-heading">
//                   <div className="checkout-heading-icon">
//                     <FiUser />
//                   </div>

//                   <div>
//                     <h2>Recipient Information</h2>
//                     <p>
//                       Enter the details of the gift recipient.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="checkout-form-grid">

//                   <div className="checkout-field">
//                     <label htmlFor="senderEmail">
//                       Sender Email
//                     </label>

//                     <div className="checkout-input-wrapper">
//                       <FiMail />

//                       <input
//                         id="senderEmail"
//                         type="email"
//                         name="senderEmail"
//                         placeholder="Your email address"
//                         value={formData.senderEmail}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div className="checkout-field">
//                     <label htmlFor="recipientName">
//                       Recipient Full Name
//                     </label>

//                     <div className="checkout-input-wrapper">
//                       <FiUser />

//                       <input
//                         id="recipientName"
//                         type="text"
//                         name="recipientName"
//                         placeholder="Recipient's full name"
//                         value={formData.recipientName}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div className="checkout-field checkout-full-width">
//                     <label htmlFor="recipientEmail">
//                       Recipient Email
//                     </label>

//                     <div className="checkout-input-wrapper">
//                       <FiMail />

//                       <input
//                         id="recipientEmail"
//                         type="email"
//                         name="recipientEmail"
//                         placeholder="Recipient's email address"
//                         value={formData.recipientEmail}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>
//                   </div>

//                   {/* Recipient Address */}

//                   <div className="checkout-field checkout-full-width">
//                     <label htmlFor="recipientAddress">
//                       Recipient's Address
//                     </label>

//                     <div className="checkout-input-wrapper checkout-textarea-wrapper">
//                       <FiMapPin />

//                       <textarea
//                         id="recipientAddress"
//                         name="recipientAddress"
//                         placeholder="Enter recipient's full delivery address"
//                         value={formData.recipientAddress}
//                         onChange={handleChange}
//                         rows={3}
//                         required
//                       />
//                     </div>
//                   </div>

//                   {/* Gift Message */}

//                   <div className="checkout-field checkout-full-width">
//                     <label htmlFor="message">
//                       Gift Message (Optional)
//                     </label>

//                     <div className="checkout-input-wrapper checkout-textarea-wrapper">
//                       <FiMessageSquare />

//                       <textarea
//                         id="message"
//                         name="message"
//                         placeholder="Write a message for the recipient..."
//                         value={formData.message}
//                         onChange={handleChange}
//                         maxLength={300}
//                         rows={4}
//                       />
//                     </div>

//                     <small>
//                       {formData.message.length}/300 characters
//                     </small>
//                   </div>

//                 </div>
//               </section>

//               {/* Payment Method */}

//               <section className="checkout-section">
//                 <div className="checkout-section-heading">
//                   <div className="checkout-heading-icon">
//                     <FiCreditCard />
//                   </div>

//                   <div>
//                     <h2>Payment Method</h2>
//                     <p>
//                       Pay directly from your PH Logs main balance.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="checkout-payment-option selected">
//                   <div className="checkout-payment-icon">
//                     <FiCreditCard />
//                   </div>

//                   <div className="checkout-payment-info">
//                     <h3>Main Wallet Balance</h3>

//                     <p>
//                       Available balance:{" "}
//                       {loadingBalance
//                         ? "Loading..."
//                         : formattedBalance}
//                     </p>
//                   </div>

//                   <FiCheckCircle className="checkout-payment-check" />
//                 </div>

//                 {!loadingBalance && !sufficientBalance && (
//                   <div className="checkout-warning">
//                     <FiAlertCircle />

//                     <span>
//                       Your wallet balance is insufficient for this order.
//                     </span>
//                   </div>
//                 )}

//                 <div className="checkout-wallet-note">
//                   <FiShield />

//                   <span>
//                     Payment will be deducted from your main wallet
//                     after the order is successfully processed.
//                   </span>
//                 </div>
//               </section>

//             </div>

//             {/* Order Summary */}

//             <aside className="checkout-summary">
//               <h2>Order Summary</h2>

//               <p className="checkout-item-count">
//                 {cartCount} item{cartCount !== 1 ? "s" : ""} in your cart
//               </p>

//               <div className="checkout-summary-items">
//                 {cart.map((item) => (
//                   <div
//                     className="checkout-summary-item"
//                     key={item.id || item._id}
//                   >
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                     />

//                     <div className="checkout-summary-item-info">
//                       <h4>{item.name}</h4>
//                       <p>Qty: {item.quantity}</p>
//                     </div>

//                     <strong>
//                       {formatPrice(
//                         Number(item.price) * Number(item.quantity)
//                       )}
//                     </strong>
//                   </div>
//                 ))}
//               </div>

//               <div className="checkout-summary-divider" />

//               <div className="checkout-summary-row">
//                 <span>Subtotal</span>
//                 <strong>{formatPrice(cartTotal)}</strong>
//               </div>

//               <div className="checkout-summary-row">
//                 <span>Delivery Fee</span>
//                 <strong className="checkout-free">Free</strong>
//               </div>

//               <div className="checkout-summary-divider" />

//               <div className="checkout-summary-row checkout-total">
//                 <span>Total</span>
//                 <strong>{formatPrice(total)}</strong>
//               </div>

//               <div className="checkout-balance-info">
//                 <span>Main Wallet Balance</span>

//                 <strong>
//                   {loadingBalance
//                     ? "Loading..."
//                     : formattedBalance}
//                 </strong>
//               </div>

//               <div className="checkout-balance-info">
//                 <span>Balance After Payment</span>

//                 <strong
//                   className={
//                     sufficientBalance
//                       ? ""
//                       : "checkout-insufficient"
//                   }
//                 >
//                   {loadingBalance
//                     ? "Loading..."
//                     : formatPrice(
//                         Math.max(0, walletBalance - total)
//                       )}
//                 </strong>
//               </div>

//               {error && (
//                 <div className="checkout-error">
//                   <FiAlertCircle />
//                   {error}
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 className="checkout-place-order"
//                 disabled={
//                   loading ||
//                   loadingBalance ||
//                   !sufficientBalance
//                 }
//               >
//                 {loading
//                   ? "Processing..."
//                   : `Pay ${formatPrice(total)}`}
//               </button>

//               <p className="checkout-terms">
//                 By placing your order, you agree to our terms and
//                 conditions.
//               </p>

//             </aside>

//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Checkout;


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
    FiArrowLeft,
    FiCheckCircle,
    FiCreditCard,
    FiGift,
    FiMail,
    FiMessageSquare,
    FiShield,
    FiUser,
    FiAlertCircle,
    FiMapPin,
    FiPhone,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { useBalance } from "../context/BalanceContext";

import "../styles/checkout.css";

const API_URL = process.env.REACT_APP_API_URL;

const Checkout = () => {
    const navigate = useNavigate();

    const {
        cart,
        cartCount,
        cartTotal,
        clearCart,
    } = useCart();

    const {
        balance,
        formattedBalance,
        loadingBalance,
        refreshBalance,
    } = useBalance();

    const [formData, setFormData] = useState({
        senderName: "",
        senderWhatsApp: "",
        senderEmail: "",
        recipientName: "",
        recipientEmail: "",
        recipientAddress: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const deliveryFee = 0;
    const total = Number(cartTotal) + deliveryFee;

    const walletBalance = Number(balance) || 0;
    const sufficientBalance = walletBalance >= total;

    const formatPrice = (amount) =>
        new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            minimumFractionDigits: 2,
        }).format(Number(amount) || 0);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (error) setError("");
    };

    // ========================================
    // PROCESS GIFT PAYMENT
    // ========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!cart.length) {
            setError("Your cart is empty.");
            return;
        }

        if (
            !formData.senderName.trim() ||
            !formData.senderWhatsApp.trim() ||
            !formData.senderEmail.trim() ||
            !formData.recipientName.trim() ||
            !formData.recipientEmail.trim() ||
            !formData.recipientAddress.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        if (loadingBalance) {
            setError("Please wait while your wallet balance loads.");
            return;
        }

        if (!sufficientBalance) {
            setError(
                "Insufficient main wallet balance. Please fund your wallet to continue."
            );
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            setError("Your session has expired. Please log in again.");
            return;
        }

        setLoading(true);

        try {
            // Send product IDs, quantities,
            // sender details and recipient details.
            // Backend retrieves and validates actual prices.

            const orderPayload = {
                items: cart.map((item) => ({
                    productId: item.id || item._id,
                    quantity: Number(item.quantity) || 1,
                })),

                // Sender information
                senderName: formData.senderName.trim(),
                senderWhatsApp: formData.senderWhatsApp.trim(),
                senderEmail: formData.senderEmail.trim(),

                // Recipient information
                recipientName: formData.recipientName.trim(),
                recipientEmail: formData.recipientEmail.trim(),
                recipientAddress: formData.recipientAddress.trim(),

                // Gift message
                message: formData.message.trim(),
            };

            const response = await axios.post(
                `${API_URL}/api/gifts/orders`,
                orderPayload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            if (
                !response.data.success ||
                !response.data.order ||
                response.data.order.paymentStatus !== "successful"
            ) {
                throw new Error(
                    response.data.message ||
                    "Payment could not be confirmed."
                );
            }

            const confirmedOrder = response.data.order;

            // Refresh wallet balance after confirmed deduction.
            await refreshBalance();

            // Remove purchased products from cart.
            clearCart();

            // Navigate to Order Confirmation.
            navigate("/gift/order-confirmation", {
                replace: true,
                state: {
                    order: confirmedOrder,
                },
            });

        } catch (err) {
            console.error("Gift checkout error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to process your gift order. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    // ========================================
    // EMPTY CART
    // ========================================

    if (!cart.length) {
        return (
            <div className="checkout-page">
                <div className="checkout-empty">
                    <FiGift size={42} />

                    <h2>Your cart is empty</h2>

                    <p>
                        Add some gifts before proceeding to checkout.
                    </p>

                    <Link
                        to="/gift"
                        className="checkout-back-button"
                    >
                        Explore Gifts
                    </Link>
                </div>
            </div>
        );
    }

    // ========================================
    // CHECKOUT PAGE
    // ========================================

    return (
        <div className="checkout-page">
            <div className="checkout-container">

                <Link
                    to="/gift"
                    className="checkout-back-link"
                >
                    <FiArrowLeft />
                    Continue Shopping
                </Link>

                <div className="checkout-heading">
                    <div>
                        <h1>Checkout</h1>
                        <p>Complete your gift order securely.</p>
                    </div>

                    <div className="checkout-secure">
                        <FiShield />
                        Secure Checkout
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="checkout-layout">

                        <div className="checkout-main">

                            {/* Sender & Recipient Information */}

                            <section className="checkout-section">
                                <div className="checkout-section-heading">
                                    <div className="checkout-heading-icon">
                                        <FiUser />
                                    </div>

                                    <div>
                                        <h2>Sender & Recipient Information</h2>
                                        <p>
                                            Enter your details and the
                                            information of the gift recipient.
                                        </p>
                                    </div>
                                </div>

                                <div className="checkout-form-grid">

                                    {/* Sender Full Name */}

                                    <div className="checkout-field">
                                        <label htmlFor="senderName">
                                            Sender's Full Name
                                        </label>

                                        <div className="checkout-input-wrapper">
                                            <FiUser />

                                            <input
                                                id="senderName"
                                                type="text"
                                                name="senderName"
                                                placeholder="Enter your full name"
                                                value={formData.senderName}
                                                onChange={handleChange}
                                                autoComplete="name"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Sender WhatsApp Number */}

                                    <div className="checkout-field">
                                        <label htmlFor="senderWhatsApp">
                                            Sender's WhatsApp Number
                                        </label>

                                        <div className="checkout-input-wrapper">
                                            <FiPhone />

                                            <input
                                                id="senderWhatsApp"
                                                type="tel"
                                                name="senderWhatsApp"
                                                placeholder="e.g. +2348012345678"
                                                value={formData.senderWhatsApp}
                                                onChange={handleChange}
                                                autoComplete="tel"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Sender Email */}

                                    <div className="checkout-field checkout-full-width">
                                        <label htmlFor="senderEmail">
                                            Sender Email
                                        </label>

                                        <div className="checkout-input-wrapper">
                                            <FiMail />

                                            <input
                                                id="senderEmail"
                                                type="email"
                                                name="senderEmail"
                                                placeholder="Your email address"
                                                value={formData.senderEmail}
                                                onChange={handleChange}
                                                autoComplete="email"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Recipient Full Name */}

                                    <div className="checkout-field">
                                        <label htmlFor="recipientName">
                                            Recipient Full Name
                                        </label>

                                        <div className="checkout-input-wrapper">
                                            <FiUser />

                                            <input
                                                id="recipientName"
                                                type="text"
                                                name="recipientName"
                                                placeholder="Recipient's full name"
                                                value={formData.recipientName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Recipient Email */}

                                    <div className="checkout-field">
                                        <label htmlFor="recipientEmail">
                                            Recipient Email
                                        </label>

                                        <div className="checkout-input-wrapper">
                                            <FiMail />

                                            <input
                                                id="recipientEmail"
                                                type="email"
                                                name="recipientEmail"
                                                placeholder="Recipient's email address"
                                                value={formData.recipientEmail}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Recipient Address */}

                                    <div className="checkout-field checkout-full-width">
                                        <label htmlFor="recipientAddress">
                                            Recipient's Address
                                        </label>

                                        <div className="checkout-input-wrapper checkout-textarea-wrapper">
                                            <FiMapPin />

                                            <textarea
                                                id="recipientAddress"
                                                name="recipientAddress"
                                                placeholder="Enter recipient's full delivery address"
                                                value={formData.recipientAddress}
                                                onChange={handleChange}
                                                rows={3}
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Gift Message */}

                                    <div className="checkout-field checkout-full-width">
                                        <label htmlFor="message">
                                            Gift Message (Optional)
                                        </label>

                                        <div className="checkout-input-wrapper checkout-textarea-wrapper">
                                            <FiMessageSquare />

                                            <textarea
                                                id="message"
                                                name="message"
                                                placeholder="Write a message for the recipient..."
                                                value={formData.message}
                                                onChange={handleChange}
                                                maxLength={300}
                                                rows={4}
                                            />
                                        </div>

                                        <small>
                                            {formData.message.length}/300 characters
                                        </small>
                                    </div>

                                </div>
                            </section>

                            {/* Payment Method */}

                            <section className="checkout-section">
                                <div className="checkout-section-heading">
                                    <div className="checkout-heading-icon">
                                        <FiCreditCard />
                                    </div>

                                    <div>
                                        <h2>Payment Method</h2>
                                        <p>
                                            Pay directly from your PH Logs main balance.
                                        </p>
                                    </div>
                                </div>

                                <div className="checkout-payment-option selected">
                                    <div className="checkout-payment-icon">
                                        <FiCreditCard />
                                    </div>

                                    <div className="checkout-payment-info">
                                        <h3>Main Wallet Balance</h3>

                                        <p>
                                            Available balance:{" "}
                                            {loadingBalance
                                                ? "Loading..."
                                                : formattedBalance}
                                        </p>
                                    </div>

                                    <FiCheckCircle className="checkout-payment-check" />
                                </div>

                                {!loadingBalance && !sufficientBalance && (
                                    <div className="checkout-warning">
                                        <FiAlertCircle />

                                        <span>
                                            Your wallet balance is insufficient for this order.
                                        </span>
                                    </div>
                                )}

                                <div className="checkout-wallet-note">
                                    <FiShield />

                                    <span>
                                        Payment will be deducted from your main wallet
                                        after the order is successfully processed.
                                    </span>
                                </div>
                            </section>

                        </div>

                        {/* Order Summary */}

                        <aside className="checkout-summary">
                            <h2>Order Summary</h2>

                            <p className="checkout-item-count">
                                {cartCount} item{cartCount !== 1 ? "s" : ""} in your cart
                            </p>

                            <div className="checkout-summary-items">
                                {cart.map((item) => (
                                    <div
                                        className="checkout-summary-item"
                                        key={item.id || item._id}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />

                                        <div className="checkout-summary-item-info">
                                            <h4>{item.name}</h4>
                                            <p>Qty: {item.quantity}</p>
                                        </div>

                                        <strong>
                                            {formatPrice(
                                                Number(item.price) *
                                                Number(item.quantity)
                                            )}
                                        </strong>
                                    </div>
                                ))}
                            </div>

                            <div className="checkout-summary-divider" />

                            <div className="checkout-summary-row">
                                <span>Subtotal</span>
                                <strong>{formatPrice(cartTotal)}</strong>
                            </div>

                            <div className="checkout-summary-row">
                                <span>Delivery Fee</span>
                                <strong className="checkout-free">Free</strong>
                            </div>

                            <div className="checkout-summary-divider" />

                            <div className="checkout-summary-row checkout-total">
                                <span>Total</span>
                                <strong>{formatPrice(total)}</strong>
                            </div>

                            <div className="checkout-balance-info">
                                <span>Main Wallet Balance</span>

                                <strong>
                                    {loadingBalance
                                        ? "Loading..."
                                        : formattedBalance}
                                </strong>
                            </div>

                            <div className="checkout-balance-info">
                                <span>Balance After Payment</span>

                                <strong
                                    className={
                                        sufficientBalance
                                            ? ""
                                            : "checkout-insufficient"
                                    }
                                >
                                    {loadingBalance
                                        ? "Loading..."
                                        : formatPrice(
                                            Math.max(0, walletBalance - total)
                                        )}
                                </strong>
                            </div>

                            {error && (
                                <div className="checkout-error">
                                    <FiAlertCircle />
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="checkout-place-order"
                                disabled={
                                    loading ||
                                    loadingBalance ||
                                    !sufficientBalance
                                }
                            >
                                {loading
                                    ? "Processing..."
                                    : `Pay ${formatPrice(total)}`}
                            </button>

                            <p className="checkout-terms">
                                By placing your order, you agree to our terms and
                                conditions.
                            </p>

                        </aside>

                    </div>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
