import { Phone, FileText, Clock, Shield, Award } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Fontanero profesional trabajando"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsl(215 25% 10% / 0.75), hsl(215 25% 15% / 0.92))" }} />

      <div className="relative z-10 container mx-auto px-4 text-center py-32">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-primary font-medium">
            <Clock className="w-4 h-4" />
            Servicio de urgencias 24/7
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            Fontanero Profesional{" "}
            <span className="text-gradient">24/7</span>{" "}
            en A Coruña
          </h1>

          <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Reparaciones urgentes, instalaciones y mantenimiento con garantía
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href="tel:+34623219536"
              className="gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-glow animate-pulse-glow"
            >
              <Phone className="w-5 h-5" />
              Llamar ahora
            </a>
            <a
              href="#contacto"
              className="glass text-foreground px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-secondary transition-all"
            >
              <FileText className="w-5 h-5" />
              Solicitar presupuesto
            </a>
          </div>

          <a href="tel:+34623219536" className="text-2xl md:text-3xl font-bold text-primary mb-10 block">
            +34 623 21 95 36
          </a>

          <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm text-foreground/70">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Más de 15 años de experiencia
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Servicio urgente
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Garantía en todos los trabajos
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
