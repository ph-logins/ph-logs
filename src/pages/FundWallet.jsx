// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   FiInfo,
//   FiChevronRight,
// } from "react-icons/fi";

// import flutterwaveLogo from "../assets/flutterwave.png";
// import paystackLogo from "../assets/paystack.png";

// import "../styles/fund-wallet.css";

// const API_URL = process.env.REACT_APP_API_URL;

// const quickAmounts = [1000, 5000, 10000, 50000];

// const FundWallet = () => {
//   const [amount, setAmount] = useState("");
//   const [gateway, setGateway] = useState("flutterwave");
//   const [loading, setLoading] = useState(false);
//   const [recentDeposits, setRecentDeposits] = useState([]);
//   const [loadingDeposits, setLoadingDeposits] = useState(true);
//   const [paymentStarted, setPaymentStarted] = useState(false);

//   useEffect(() => {
//   const gatewayName =
//     gateway === "flutterwave" ? "Flutterwave" : "Paystack";

//   document.title = `Fund Wallet (${gatewayName}) - PH Logs`;
// }, [gateway]);

//   const handleQuickAmount = (value) => {
//     setAmount(value);
//   };

//   // const handleFundWallet = async () => {
//   //   if (!amount || Number(amount) < 1000) {
//   //     return alert("Minimum deposit is ₦1,000");
//   //   }

//   //   try {
//   //     setLoading(true);

//   //     const token = localStorage.getItem("token");

//   //     const endpoint =
//   //       gateway === "flutterwave"
//   //         ? `${API_URL}/api/flutterwave/init`
//   //         : `${API_URL}/api/paystack/init`;

//   //     const { data } = await axios.post(
//   //       endpoint,
//   //       {
//   //         amount: Number(amount),
//   //       },
//   //       {
//   //         headers: {
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //       }
//   //     );

//   //     window.location.href = data.paymentUrl;
//   //   } catch (err) {
//   //     alert(
//   //       err.response?.data?.message ||
//   //         "Unable to initialize payment."
//   //     );
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

// //   const handleFundWallet = async () => {
// //   if (loading) return;

// //   if (!amount || Number(amount) < 1000) {
// //     return alert("Minimum deposit is ₦1,000");
// //   }

// //   try {
// //     setLoading(true);

// //     const token = localStorage.getItem("token");

// //     const endpoint =
// //       gateway === "flutterwave"
// //         ? `${API_URL}/api/flutterwave/init`
// //         : `${API_URL}/api/paystack/init`;

// //     const { data } = await axios.post(
// //       endpoint,
// //       { amount: Number(amount) },
// //       {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       }
// //     );

// //     window.location.replace(data.paymentUrl);
// //   } catch (err) {
// //     alert(
// //       err.response?.data?.message ||
// //         "Unable to initialize payment."
// //     );

// //     setLoading(false);
// //   }
// // };

// const handleFundWallet = async () => {
//   if (loading) return;

//   if (!amount || Number(amount) < 1000) {
//     return alert("Minimum deposit is ₦1,000");
//   }

//   try {
//     setLoading(true);

//     const token = localStorage.getItem("token");

//     const endpoint =
//       gateway === "flutterwave"
//         ? `${API_URL}/api/flutterwave/init`
//         : `${API_URL}/api/paystack/init`;

//     const { data } = await axios.post(
//       endpoint,
//       {
//         amount: Number(amount),
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     // Mark payment as started
//     setPaymentStarted(true);

//     window.location.replace(data.paymentUrl);
//   } catch (err) {
//     alert(
//       err.response?.data?.message ||
//         "Unable to initialize payment."
//     );

//     setLoading(false);
//     setPaymentStarted(false);
//   }
// };
  
//   const fetchRecentDeposits = async () => {
//   try {
//     setLoadingDeposits(true);

//     const token = localStorage.getItem("token");

//     const { data } = await axios.get(
//       `${API_URL}/api/transaction/recent-deposits`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     setRecentDeposits(data.deposits || []);
//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoadingDeposits(false);
//   }
// };

// useEffect(() => {
//   fetchRecentDeposits();
// }, []);
  
//   const formatDate = (date) => {
//   return new Date(date).toLocaleString("en-NG", {
//     day: "numeric",
//     month: "short",
//     hour: "numeric",
//     minute: "2-digit",
//   });
// };

//   return (
//     <div className="wallet-page">

//       {/* HEADER */}
//       <div className="wallet-header">
//         <h1>Fund Wallet</h1>

//         <p>
//           Add funds to your account using a secure payment gateway.
//         </p>
//       </div>

//       {/* CARD */}
//       <div className="wallet-card">

//         {/* STEPS */}
// <div className="wallet-steps">

//   <div className={`wallet-step ${amount ? "active" : ""}`}>
//     <div className="wallet-step-circle">1</div>

//     <div>
//       <h4>Enter Amount</h4>
//       <p>Choose amount to fund</p>
//     </div>
//   </div>

//   <div className="wallet-step-arrow">
//     <FiChevronRight />
//   </div>

//   <div
//     className={`wallet-step ${
//       Number(amount) >= 1000 ? "active" : ""
//     }`}
//   >
//     <div className="wallet-step-circle">2</div>

//     <div>
//       <h4>Select Gateway</h4>
//       <p>Choose payment method</p>
//     </div>
//   </div>

//   <div className="wallet-step-arrow">
//     <FiChevronRight />
//   </div>

//   <div
//     className={`wallet-step ${
//       paymentStarted ? "active" : ""
//     }`}
//   >
//     <div className="wallet-step-circle">3</div>

//     <div>
//       <h4>Complete Payment</h4>
//       <p>Secure checkout</p>
//     </div>
//   </div>

// </div>

//         {/* FORM */}
//         <div className="wallet-form">

//           {/* Amount */}
//           <div className="wallet-field">
//             <label>Amount</label>

//             <div className="wallet-amount-input">
//               <span>₦</span>

//               <input
//                 type="number"
//                 placeholder="5000"
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//               />
//             </div>
//           </div>

//           {/* Quick Amounts */}
//           <div className="wallet-field">

//             <label>
//               Min: ₦1,000 • Max: ₦500,000
//             </label>

//             <div className="wallet-quick-amounts">

//               {quickAmounts.map((value) => (

//                 <button
//                   key={value}
//                   type="button"
//                   className={
//                     Number(amount) === value
//                       ? "active"
//                       : ""
//                   }
//                   onClick={() =>
//                     handleQuickAmount(value)
//                   }
//                 >
//                   ₦{value.toLocaleString()}
//                 </button>

//               ))}

//             </div>

//           </div>

//           {/* Payment Gateway */}
//           <div className="wallet-field">

//             <label>Payment Gateway</label>

//             <div className="wallet-gateway-grid">
//                             {/* Flutterwave */}
//               <div
//                 className={`wallet-gateway-card ${
//                   gateway === "flutterwave" ? "active" : ""
//                 }`}
//                 onClick={() => setGateway("flutterwave")}
//               >
//                 <div className="wallet-gateway-left">
//                   <img
//                     src={flutterwaveLogo}
//                     alt="Flutterwave"
//                     className="wallet-gateway-logo"
//                   />

//                   <div>
//                     <h4>Flutterwave</h4>
//                     <p>Card • Transfer • USSD</p>
//                   </div>
//                 </div>

//                 <div
//                   className={`wallet-radio ${
//                     gateway === "flutterwave" ? "active" : ""
//                   }`}
//                 >
//                   <span />
//                 </div>
//               </div>

//               {/* Paystack */}
//               <div
//                 className={`wallet-gateway-card ${
//                   gateway === "paystack" ? "active" : ""
//                 }`}
//                 onClick={() => setGateway("paystack")}
//               >
//                 <div className="wallet-gateway-left">
//                   <img
//                     src={paystackLogo}
//                     alt="Paystack"
//                     className="wallet-gateway-logo"
//                   />

//                   <div>
//                     <h4>Paystack</h4>
//                     <p>Card • Bank Transfer • USSD</p>
//                   </div>
//                 </div>

//                 <div
//                   className={`wallet-radio ${
//                     gateway === "paystack" ? "active" : ""
//                   }`}
//                 >
//                   <span />
//                 </div>
//               </div>

//             </div>
//           </div>

//         </div>

//         {/* ACTION */}
//         <div className="wallet-action-row">

//           <button
//   className="wallet-fund-btn"
//   onClick={handleFundWallet}
//   disabled={loading}
// >
//   {loading
//     ? "Redirecting..."
//     : `Fund via ${
//         gateway === "flutterwave"
//           ? "Flutterwave"
//           : "Paystack"
//       }`}
// </button>

//         </div>

//         {/* NOTICE */}
//         <div className="wallet-notice">
//           <FiInfo />

//           <span>
//             Payments are securely processed through payment gateways.
//           </span>
//         </div>

//       </div>

//       {/* RECENT DEPOSITS */}
//      <div className="wallet-transactions-card">

//   <div className="wallet-transactions-header">
//     <h3>Recent Deposits</h3>

//     <button 
//       type="button"
//       onClick={() => window.location.href = "/transactions"}
//       >
//       View All
//     </button>
//   </div>

// {loadingDeposits ? (
//   Array.from({ length: 3 }).map((_, index) => (
//     <div
//       className="wallet-transaction-item wallet-transaction-skeleton"
//       key={index}
//     >
//       <div className="wallet-transaction-left">
//         <div className="wallet-transaction-info">
//           <div className="wallet-skeleton wallet-skeleton-title" />
//           <div className="wallet-skeleton wallet-skeleton-date" />
//         </div>
//       </div>

//       <div className="wallet-transaction-right">
//         <div className="wallet-skeleton wallet-skeleton-status" />
//         <div className="wallet-skeleton wallet-skeleton-amount" />
//       </div>
//     </div>
//   ))
// ) : recentDeposits.length === 0 ? (
//   <p>No deposits yet.</p>
// ) : (
//   recentDeposits.slice(0, 3).map((deposit) => (
//       <div
//         className="wallet-transaction-item"
//         key={deposit._id}
//       >
//         <div>
//           <h4>
//   {deposit.provider === "FLUTTERWAVE"
//     ? "Flutterwave Deposit"
//     : deposit.provider === "PAYSTACK"
//     ? "Paystack Deposit"
//     : "Wallet Deposit"}
// </h4>

//           <p>{formatDate(deposit.createdAt)}</p>
//         </div>

//         <div className="wallet-transaction-right">
//           <span
//             className={`wallet-status ${deposit.status.toLowerCase()}`}
//           >
//   {deposit.status}
// </span>
//           <h4>
//             +₦{Number(deposit.amount).toLocaleString()}
//           </h4>
//         </div>
//       </div>
//     ))
//   )}

// </div>
            
//       {/* HELP CARD */}
//       <div className="wallet-help-card">

//         <div>
//           <h4>Need help funding?</h4>

//           <p>
//             Contact our support team if your payment
//             hasn't reflected in your wallet after a
//             successful transaction.
//           </p>
//         </div>

//         <button
//           className="wallet-docs-btn"
//           onClick={() => window.location.href = "/support"}
//         >
//           Contact Support
//         </button>

//       </div>

//     </div>
//   );
// };

// export default FundWallet;



import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    FiInfo,
    FiChevronRight,
    FiArrowRight,
    FiArrowLeft,
    FiCopy,
    FiCheck,
} from "react-icons/fi";

import flutterwaveLogo from "../assets/flutterwave.png";
import korapayLogo from "../assets/korapay.png";
import USDTLogo from "../assets/usdt-logo.png";

import "../styles/fund-wallet.css";

const API_URL = process.env.REACT_APP_API_URL;

const quickAmounts = [1000, 5000, 10000, 50000];

const FundWallet = () => {
    const [amount, setAmount] = useState("");
    const [gateway, setGateway] = useState("flutterwave");
    const [loading, setLoading] = useState(false);

    const [recentDeposits, setRecentDeposits] = useState([]);
    const [loadingDeposits, setLoadingDeposits] = useState(true);

    const [paymentStarted, setPaymentStarted] = useState(false);

    // Crypto payment details
    const [paymentDetails, setPaymentDetails] = useState(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const gatewayName = {
            flutterwave: "Flutterwave",
            korapay: "Korapay",
            nowpayments: "Crypto",
        };

        document.title = `Fund Wallet (${gatewayName[gateway]}) - PH Logs`;
    }, [gateway]);

    // =========================
    // QUICK AMOUNTS
    // =========================

    const handleQuickAmount = (value) => {
        setAmount(value);
    };

    // =========================
    // COPY CRYPTO ADDRESS
    // =========================

    const copyAddress = async () => {
        try {
            await navigator.clipboard.writeText(
                paymentDetails.pay_address
            );

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch (error) {
            alert("Unable to copy address. Please copy it manually.");
        }
    };

    // =========================
    // BACK TO FUNDING
    // =========================

    const handleBack = () => {
        setPaymentDetails(null);
        setCopied(false);
        setPaymentStarted(false);
        setGateway("flutterwave");
    };

    // =========================
    // INITIALIZE PAYMENT
    // =========================

    const handleFundWallet = async () => {
        if (loading) return;

        const numericAmount = Number(amount);

        if (!amount || !Number.isFinite(numericAmount)) {
            return alert("Please enter a valid amount.");
        }

        if (numericAmount < 1000) {
            return alert("Minimum deposit is ₦1,000.");
        }

        if (numericAmount > 500000) {
            return alert("Maximum deposit is ₦500,000.");
        }

        if (
            gateway === "nowpayments" &&
            numericAmount < 15000
        ) {
            return alert("Minimum crypto deposit is ₦15,000.");
        }

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                throw new Error("Please login to continue.");
            }

            const endpoints = {
                flutterwave: "/api/flutterwave/init",
                korapay: "/api/korapay/init",
                nowpayments: "/api/nowpayments/init",
            };

            const endpoint = endpoints[gateway];

            if (!endpoint) {
                throw new Error("Invalid payment method selected.");
            }

            const { data } = await axios.post(
                `${API_URL}${endpoint}`,
                {
                    amount: numericAmount,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            // =========================
            // CRYPTO PAYMENT
            // =========================

            if (gateway === "nowpayments") {
                if (
                    !data.pay_address ||
                    !data.pay_amount ||
                    !data.payment_id
                ) {
                    throw new Error(
                        "Crypto payment details were not returned. Please try again."
                    );
                }

                setPaymentDetails(data);
                setPaymentStarted(true);

                return;
            }

            // =========================
            // FLUTTERWAVE / KORAPAY
            // =========================

            let checkoutUrl = "";

            if (gateway === "flutterwave") {
                checkoutUrl = data.paymentUrl;
            }

            if (gateway === "korapay") {
                checkoutUrl = data.checkout_url;
            }

            if (!checkoutUrl) {
                throw new Error("Payment checkout URL is missing.");
            }

            setPaymentStarted(true);

            window.location.replace(checkoutUrl);

        } catch (error) {
            console.error("Wallet funding error:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Unable to initialize payment."
            );

            setPaymentStarted(false);

        } finally {
            setLoading(false);
        }
    };

    // =========================
    // RECENT DEPOSITS
    // =========================

    const fetchRecentDeposits = async () => {
        try {
            setLoadingDeposits(true);

            const token = localStorage.getItem("token");

            const { data } = await axios.get(
                `${API_URL}/api/transaction/recent-deposits`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setRecentDeposits(data.deposits || []);

        } catch (error) {
            console.error("Recent deposits error:", error);

        } finally {
            setLoadingDeposits(false);
        }
    };

    useEffect(() => {
        fetchRecentDeposits();
    }, []);

    // =========================
    // FORMAT DATE
    // =========================

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-NG", {
            day: "numeric",
            month: "short",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    // =========================
    // GATEWAY NAME
    // =========================

    const gatewayName = {
        flutterwave: "Flutterwave",
        korapay: "Korapay",
        nowpayments: "Crypto",
    };

    // =========================
    // CRYPTO PAYMENT SCREEN
    // =========================

    if (paymentDetails) {
        return (
            <div className="wallet-page">

                <div className="wallet-header">
                    <h1>Complete USDT Payment</h1>

                    <p>
                        Send USDT to the wallet address below
                        to fund your PH Logs account.
                    </p>
                </div>

                <div className="wallet-card usdt-payment-card">

                    <button
                        className="usdt-back-btn"
                        onClick={handleBack}
                        type="button"
                    >
                        <FiArrowLeft />
                        Back to Funding
                    </button>

                    <div className="usdt-payment-header">

                        <img
                            src={USDTLogo}
                            alt="USDT"
                        />

                        <div>
                            <h3>USDT Payment</h3>
                            <span>NOWPayments</span>
                        </div>

                    </div>

                    <div className="usdt-status">
                        <span className="usdt-status-dot" />
                        Waiting for payment
                    </div>

                    <div className="usdt-amount-box">

                        <span>Amount to send</span>

                        <h1>
                            {paymentDetails.pay_amount} USDT
                        </h1>

                        <small>
                            Exact payment amount required
                        </small>

                    </div>

                    <div className="usdt-network-box">

                        <span>Payment Network</span>

                        <strong>TRON (TRC20)</strong>

                    </div>

                    <div className="usdt-address-section">

                        <label>USDT Receiving Address</label>

                        <div className="usdt-address-box">

                            <p>
                                {paymentDetails.pay_address}
                            </p>

                            <button
                                type="button"
                                onClick={copyAddress}
                                title="Copy address"
                            >
                                {copied ? (
                                    <FiCheck />
                                ) : (
                                    <FiCopy />
                                )}
                            </button>

                        </div>

                        <small>
                            {copied
                                ? "Address copied successfully!"
                                : "Copy this address and send the exact USDT amount."
                            }
                        </small>

                    </div>

                    <div className="usdt-warning">

                        <strong>Important</strong>

                        <p>
                            Only send USDT using the TRC20 network.
                            Make sure you send the exact amount displayed.
                            Using another network may result in loss of funds.
                        </p>

                    </div>

                    <div className="usdt-reference">

                        <span>Payment Reference</span>

                        <strong>
                            {paymentDetails.reference ||
                                paymentDetails.payment_id}
                        </strong>

                    </div>

                    <div className="usdt-footer">

                        <FiInfo />

                        Your wallet will be credited automatically
                        once NOWPayments confirms your payment.

                    </div>

                    <button
                        className="wallet-fund-btn"
                        type="button"
                        onClick={handleBack}
                    >
                        Back to Funding
                        <FiArrowRight />
                    </button>

                </div>

            </div>
        );
    }

    // =========================
    // NORMAL FUND WALLET SCREEN
    // =========================

    return (
        <div className="wallet-page">

            {/* HEADER */}

            <div className="wallet-header">

                <h1>Fund Wallet</h1>

                <p>
                    Add funds to your account using a secure payment method.
                </p>

            </div>

            {/* MAIN CARD */}

            <div className="wallet-card">

                {/* STEPS */}

                <div className="wallet-steps">

                    <div className={`wallet-step ${amount ? "active" : ""}`}>

                        <div className="wallet-step-circle">1</div>

                        <div>
                            <h4>Enter Amount</h4>
                            <p>Choose amount to fund</p>
                        </div>

                    </div>

                    <div className="wallet-step-arrow">
                        <FiChevronRight />
                    </div>

                    <div className={`wallet-step ${
                        Number(amount) >=
                        (gateway === "nowpayments" ? 15000 : 1000)
                            ? "active"
                            : ""
                    }`}>

                        <div className="wallet-step-circle">2</div>

                        <div>
                            <h4>Select Method</h4>
                            <p>Choose payment method</p>
                        </div>

                    </div>

                    <div className="wallet-step-arrow">
                        <FiChevronRight />
                    </div>

                    <div className={`wallet-step ${
                        paymentStarted ? "active" : ""
                    }`}>

                        <div className="wallet-step-circle">3</div>

                        <div>
                            <h4>Complete Payment</h4>
                            <p>Secure checkout</p>
                        </div>

                    </div>

                </div>

                {/* FORM */}

                <div className="wallet-form">

                    {/* AMOUNT */}

                    <div className="wallet-field">

                        <label>Amount</label>

                        <div className="wallet-amount-input">

                            <span>₦</span>

                            <input
                                type="number"
                                min="1000"
                                max="500000"
                                placeholder="5000"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />

                        </div>

                    </div>

                    {/* QUICK AMOUNTS */}

                    <div className="wallet-field">

                        <label>
                            Min: ₦1,000 • Max: ₦500,000
                        </label>

                        <div className="wallet-quick-amounts">

                            {quickAmounts.map((value) => (

                                <button
                                    key={value}
                                    type="button"
                                    className={
                                        Number(amount) === value
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => handleQuickAmount(value)}
                                >
                                    ₦{value.toLocaleString()}
                                </button>

                            ))}

                        </div>

                    </div>

                    {/* PAYMENT METHODS */}

                    <div className="wallet-field">

                        <label>Payment Method</label>

                        <div className="wallet-gateway-grid">

                            {/* FLUTTERWAVE */}

                            <div
                                className={`wallet-gateway-card ${
                                    gateway === "flutterwave" ? "active" : ""
                                }`}
                                onClick={() => setGateway("flutterwave")}
                            >

                                <div className="wallet-gateway-left">

                                    <img
                                        src={flutterwaveLogo}
                                        alt="Flutterwave"
                                        className="wallet-gateway-logo"
                                    />

                                    <div>
                                        <h4>Flutterwave</h4>
                                        <p>Card • Transfer • USSD</p>
                                    </div>

                                </div>

                                <div className={`wallet-radio ${
                                    gateway === "flutterwave" ? "active" : ""
                                }`}>
                                    <span />
                                </div>

                            </div>

                            {/* KORAPAY */}

                            <div
                                className={`wallet-gateway-card ${
                                    gateway === "korapay" ? "active" : ""
                                }`}
                                onClick={() => setGateway("korapay")}
                            >

                                <div className="wallet-gateway-left">

                                    <img
                                        src={korapayLogo}
                                        alt="Korapay"
                                        className="wallet-gateway-logo"
                                    />

                                    <div>
                                        <h4>Korapay</h4>
                                        <p>Card • Bank Transfer</p>
                                    </div>

                                </div>

                                <div className={`wallet-radio ${
                                    gateway === "korapay" ? "active" : ""
                                }`}>
                                    <span />
                                </div>

                            </div>

                            {/* CRYPTO */}

                            <div
                                className={`wallet-gateway-card ${
                                    gateway === "nowpayments" ? "active" : ""
                                }`}
                                onClick={() => setGateway("nowpayments")}
                            >

                                <div className="wallet-gateway-left">

                                    <img
                                        src={USDTLogo}
                                        alt="USDT"
                                        className="wallet-gateway-logo"
                                    />

                                    <div>
                                        <h4>Crypto (USDT)</h4>
                                        <p>USDT • TRC20 Network</p>

                                        <small className="payment-note">
                                            Minimum deposit: ₦15,000
                                        </small>
                                    </div>

                                </div>

                                <div className={`wallet-radio ${
                                    gateway === "nowpayments" ? "active" : ""
                                }`}>
                                    <span />
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* ACTION */}

                <div className="wallet-action-row">

                    <button
                        className="wallet-fund-btn"
                        onClick={handleFundWallet}
                        disabled={loading}
                    >
                        {loading
                            ? "Processing..."
                            : `Fund via ${gatewayName[gateway]}`
                        }
                    </button>

                </div>

                {/* NOTICE */}

                <div className="wallet-notice">

                    <FiInfo />

                    <span>
                        Payments are securely processed through our
                        supported payment providers.
                    </span>

                </div>

            </div>

            {/* RECENT DEPOSITS */}

            <div className="wallet-transactions-card">

                <div className="wallet-transactions-header">

                    <h3>Recent Deposits</h3>

                    <button
                        type="button"
                        onClick={() => window.location.href = "/transactions"}
                    >
                        View All
                    </button>

                </div>

                {loadingDeposits ? (

                    Array.from({ length: 3 }).map((_, index) => (

                        <div
                            className="wallet-transaction-item wallet-transaction-skeleton"
                            key={index}
                        >

                            <div className="wallet-transaction-left">
                                <div className="wallet-transaction-info">
                                    <div className="wallet-skeleton wallet-skeleton-title" />
                                    <div className="wallet-skeleton wallet-skeleton-date" />
                                </div>
                            </div>

                            <div className="wallet-transaction-right">
                                <div className="wallet-skeleton wallet-skeleton-status" />
                                <div className="wallet-skeleton wallet-skeleton-amount" />
                            </div>

                        </div>

                    ))

                ) : recentDeposits.length === 0 ? (

                    <p>No deposits yet.</p>

                ) : (

                    recentDeposits.slice(0, 3).map((deposit) => (

                        <div
                            className="wallet-transaction-item"
                            key={deposit._id}
                        >

                            <div>

                                <h4>
                                    {deposit.provider === "FLUTTERWAVE"
                                        ? "Flutterwave Deposit"
                                        : deposit.provider === "KORAPAY"
                                        ? "Korapay Deposit"
                                        : deposit.provider === "NOWPAYMENTS"
                                        ? "Crypto Deposit (USDT)"
                                        : "Wallet Deposit"
                                    }
                                </h4>

                                <p>{formatDate(deposit.createdAt)}</p>

                            </div>

                            <div className="wallet-transaction-right">

                                <span className={`wallet-status ${
                                    deposit.status.toLowerCase()
                                }`}>
                                    {deposit.status}
                                </span>

                                <h4>
                                    +₦{Number(deposit.amount).toLocaleString()}
                                </h4>

                            </div>

                        </div>

                    ))

                )}

            </div>

            {/* HELP CARD */}

            <div className="wallet-help-card">

                <div>

                    <h4>Need help funding?</h4>

                    <p>
                        Contact our support team if your payment
                        hasn't reflected in your wallet after a
                        successful transaction.
                    </p>

                </div>

                <button
                    className="wallet-docs-btn"
                    onClick={() => window.location.href = "/support"}
                >
                    Contact Support
                </button>

            </div>

        </div>
    );
};

export default FundWallet;
