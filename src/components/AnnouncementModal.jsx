
import { useState, useEffect } from "react";
import {
    FiX,
    FiHeadphones,
    FiMessageCircle,
} from "react-icons/fi";

import "../styles/components.css";

const AnnouncementModal = () => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const hidden = localStorage.getItem("whatsapp_support_closed");

        if (!hidden) {
            setOpen(true);
        }
    }, []);

    const closeModal = () => {
        localStorage.setItem("whatsapp_support_closed", "true");
        setOpen(false);
    };

    if (!open) return null;

    return (
        <div className="announcement-overlay">
            <div className="announcement-modal">
                <button
                    className="announcement-close"
                    onClick={closeModal}
                    aria-label="Close announcement"
                >
                    <FiX />
                </button>

                <div className="announcement-icon">
                    <FiHeadphones />
                </div>

                <h2>Need Help? We're Here for You! 💬</h2>

                <p>
                    Have questions, need assistance, or experiencing
                    an issue with your account? Our support team is
                    available on WhatsApp to help you.
                    Send us a direct message and we'll be happy
                    to assist you.
                </p>

                <a
                    href="https://wa.me/YOUR_PHONE_NUMBER?text=Hello%20PH%20Logs%20Support%2C%20I%20need%20assistance."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-btn"
                >
                    <FiMessageCircle />
                    Chat with Support
                </a>

                <button
                    className="announcement-dismiss"
                    onClick={closeModal}
                >
                    Maybe Later
                </button>
            </div>
        </div>
    );
};

export default AnnouncementModal;
