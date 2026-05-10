"use client";

type WhatsAppButtonProps = {
  phoneNumber?: string;
  message: string;
  buttonText?: string;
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
    <button
      type="button"
      onClick={handleWhatsAppClick}
      className="w-full rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-200/75 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
    >
      {buttonText}
    </button>
  );
}
