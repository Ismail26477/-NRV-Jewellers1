import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919657333301?text=Hello%20Varma%20Jewellers%2C%20I%20would%20like%20to%20enquire%20about%20your%20jewellery"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="text-background" />
    </a>
  );
};

export default WhatsAppButton;
