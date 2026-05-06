"use client";

import React from "react";

type WhatsAppButtonProps = {
  phoneNumber?: string;
  message: string;
  buttonText?: string;
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: "#25D366",
  color: "#FFF",
  padding: "12px 24px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "1rem",
};

export default function WhatsAppButton({
  phoneNumber = "5521969143673",
  message,
  buttonText = "Conversar no WhatsApp",
}: WhatsAppButtonProps) {
  const handleWhatsAppClick = (): void => {
    const encodedMessage: string = encodeURIComponent(message);
    const url: string = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(url, "_blank");
  };

  return (
    <button type="button" onClick={handleWhatsAppClick} style={buttonStyle}>
      {buttonText}
    </button>
  );
}
