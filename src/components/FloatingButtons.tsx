import { MessageCircle, Phone } from "lucide-react";

const FloatingButtons = () => {
  return (
    <>
      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/34623219536?text=Hola%2C%20necesito%20un%20fontanero"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 animate-float"
        style={{ background: "hsl(142 70% 45%)" }}
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-8 h-8 text-foreground" />
      </a>

      {/* Mobile call bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <a
          href="tel:+34623219536"
          className="flex items-center justify-center gap-3 gradient-primary text-primary-foreground py-4 font-bold text-lg"
        >
          <Phone className="w-5 h-5" />
          Llamar ahora — 623 21 95 36
        </a>
      </div>
    </>
  );
};

export default FloatingButtons;
