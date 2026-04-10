import { Clock, UserCheck, FileText, Zap, Sparkles } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const reasons = [
  { icon: Clock, title: "Atención 24/7", desc: "Disponibles cualquier día y hora para emergencias." },
  { icon: UserCheck, title: "Profesional con experiencia real", desc: "Más de 15 años resolviendo todo tipo de averías." },
  { icon: FileText, title: "Presupuesto sin compromiso", desc: "Te asesoramos y presupuestamos sin coste ni obligación." },
  { icon: Zap, title: "Rapidez de respuesta", desc: "Acudimos a tu domicilio en el menor tiempo posible." },
  { icon: Sparkles, title: "Trabajo limpio y garantizado", desc: "Dejamos todo impecable con garantía en cada trabajo." },
];

const WhyUs = () => {
  const ref = useFadeIn();

  return (
    <section id="porqueelegirnos" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            ¿Por qué <span className="text-gradient">elegirnos</span>?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="fade-in glass rounded-2xl p-6 text-center hover:shadow-glow hover:border-primary/30 transition-all duration-500"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                <r.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-bold mb-2">{r.title}</h3>
              <p className="text-muted-foreground text-sm">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
