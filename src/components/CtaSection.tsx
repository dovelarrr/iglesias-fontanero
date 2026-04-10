import { Phone } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const CtaSection = () => {
  const ref = useFadeIn();

  return (
    <section className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 text-center fade-in">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
          ¿Necesitas un fontanero urgente en{" "}
          <span className="text-gradient">A Coruña</span>?
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Llámanos ahora y te atenderemos de inmediato. Sin esperas, sin complicaciones.
        </p>
        <a
          href="tel:+34623219536"
          className="inline-flex items-center gap-3 gradient-primary text-primary-foreground px-10 py-5 rounded-2xl font-bold text-xl hover:opacity-90 transition-all shadow-glow animate-pulse-glow"
        >
          <Phone className="w-6 h-6" />
          Llamar ahora
        </a>
      </div>
    </section>
  );
};

export default CtaSection;
