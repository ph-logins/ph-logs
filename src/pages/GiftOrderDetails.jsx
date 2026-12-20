import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FiArrowLeft,
  FiPackage,
  FiCheckCircle,
  FiClock,
  FiUser,
  FiPhone,
  FiMail,
  FiMapPin,
  FiCreditCard,
  FiShoppingBag,
  FiAlertCircle,
} from "react-icons/fi";

import "../styles/order-confirmation.css";

const API_URL = process.env.REACT_APP_API_URL;

const GiftOrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const formatPrice = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(Number(amount || 0));

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${API_URL}/api/gifts/orders/${encodeURIComponent(orderId)}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.data?.success || !response.data?.order) {
          throw new Error("Unable to retrieve this order.");
        }

        setOrder(response.data.order);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load order details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (orderId) fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="order-confirmation-page">
        <div className="confirmation-empty">
          <FiPackage />
          <h2>Loading order details...</h2>
          <p>Please wait while we retrieve your order.</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-confirmation-page">
        <div className="confirmation-empty">
          <FiAlertCircle />
          <h2>Order not found</h2>
          <p>{error || "We couldn't find this order."}</p>

          <button onClick={() => navigate("/gift")}>
            Return to Gift Store
          </button>
        </div>
      </div>
    );
  }

  const items = order.items || [];
  const total = order.total ?? 0;

  return (
    <div className="order-confirmation-page">
      <div className="confirmation-container">

        <button
          type="button"
          className="confirmation-secondary-button"
          onClick={() => navigate(-1)}
          style={{ marginBottom: "24px" }}
        >
          <FiArrowLeft /> Back
        </button>

        {/* Header */}
        <div className="confirmation-success">
          <div className="confirmation-success-icon">
            <FiPackage />
          </div>

          <span className="confirmation-status">
            Order Details
          </span>

          <h1>Gift Order Information</h1>

          <p>
            View the details, payment information and delivery
            status of your gift order.
          </p>
        </div>

        {/* Order Reference */}
        <div className="confirmation-order-reference">
          <div>
            <span>Order Reference</span>
            <strong>{order.orderId}</strong>
          </div>
        </div>

        <div className="confirmation-content">
          <div className="confirmation-main">

            {/* Delivery Status */}
            <section className="confirmation-card">
              <div className="confirmation-card-heading">
                <FiPackage />
                <h3>Delivery Status</h3>
              </div>

              <div className="confirmation-delivery-status">
                <div className="confirmation-delivery-icon">
                  <FiClock />
                </div>

                <div>
                  <strong>
                    {order.deliveryStatus || "Processing"}
                  </strong>

                  <p>
                    Your gift order is currently being processed.
                    Delivery updates will be reflected here.
                  </p>
                </div>
              </div>
            </section>

            {/* Items */}
            <section className="confirmation-card">
              <div className="confirmation-card-heading">
                <FiShoppingBag />
                <h3>Items Ordered</h3>
              </div>

              <div className="confirmation-items">
                {items.map((item, index) => (
                  <div
                    className="confirmation-item"
                    key={item.giftId || item._id || index}
                  >
                    <div className="confirmation-item-image">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <FiShoppingBag />
                      )}
                    </div>

                    <div className="confirmation-item-info">
                      <strong>{item.name}</strong>
                      <span>
                        Quantity: {item.quantity || 1}
                      </span>
                    </div>

                    <strong className="confirmation-item-price">
                      {formatPrice(
                        item.lineTotal ??
                        Number(item.price || 0) *
                        Number(item.quantity || 1)
                      )}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="confirmation-total">
                <span>Total Paid</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </section>

            {/* Sender */}
            <section className="confirmation-card">
              <div className="confirmation-card-heading">
                <FiUser />
                <h3>Sender Details</h3>
              </div>

              <div className="confirmation-recipient-details">
                <div>
                  <FiUser />
                  <span>{order.senderName || "Not provided"}</span>
                </div>

                <div>
                  <FiPhone />
                  <span>{order.senderWhatsApp || "Not provided"}</span>
                </div>

                <div>
                  <FiMail />
                  <span>{order.senderEmail || "Not provided"}</span>
                </div>
              </div>
            </section>

            {/* Client */}
            <section className="confirmation-card">
              <div className="confirmation-card-heading">
                <FiMapPin />
                <h3>Client Details</h3>
              </div>

              <div className="confirmation-recipient-details">
                <div>
                  <FiUser />
                  <span>{order.recipientName || "Not provided"}</span>
                </div>

                {order.recipientEmail && (
                  <div>
                    <FiMail />
                    <span>{order.recipientEmail}</span>
                  </div>
                )}

                <div>
                  <FiMapPin />
                  <span>{order.recipientAddress || "Not provided"}</span>
                </div>

                {order.message && (
                  <div className="confirmation-message">
                    <span>Gift Message</span>
                    <p>{order.message}</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Payment */}
          <aside className="confirmation-sidebar">
            <div className="confirmation-card">
              <div className="confirmation-card-heading">
                <FiCreditCard />
                <h3>Payment Information</h3>
              </div>

              <div className="confirmation-payment-row">
                <span>Payment Method</span>
                <strong>Main Wallet</strong>
              </div>

              <div className="confirmation-payment-row">
                <span>Payment Status</span>
                <strong className="confirmation-paid">
                  {order.paymentStatus || "Unknown"}
                </strong>
              </div>

              <div className="confirmation-payment-row">
                <span>Amount Paid</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              {order.createdAt && (
                <div className="confirmation-payment-row">
                  <span>Order Date</span>
                  <strong>
                    {new Date(order.createdAt).toLocaleDateString(
                      "en-NG",
                      {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </strong>
                </div>
              )}

              <div className="confirmation-payment-note">
                <FiCheckCircle />
                <span>
                  Payment information is retrieved from your saved order.
                </span>
              </div>
            </div>
          </aside>
        </div>

        <div className="confirmation-actions">
          <button
            className="confirmation-secondary-button"
            onClick={() => navigate("/gift")}
          >
            Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
};

export default GiftOrderDetails;
