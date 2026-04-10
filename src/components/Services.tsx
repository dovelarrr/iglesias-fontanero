import { Droplets, Wrench, ShowerHead, Bath, Pipette, Settings } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const services = [
  { icon: Droplets, title: "Reparaciones urgentes de fugas", desc: "Localizamos y reparamos cualquier fuga de agua con rapidez para evitar daños mayores." },
  { icon: Wrench, title: "Instalaciones de fontanería", desc: "Montaje profesional de tuberías, sistemas de agua y calefacción con materiales de calidad." },
  { icon: ShowerHead, title: "Cambio de grifos y sanitarios", desc: "Renovamos tus grifos y sanitarios con acabados modernos y duraderos." },
  { icon: Bath, title: "Reformas de baños", desc: "Transformamos tu baño completo: diseño, fontanería y acabados impecables." },
  { icon: Pipette, title: "Desatascos", desc: "Servicio rápido de desatascos en tuberías, desagües y bajantes sin obras." },
  { icon: Settings, title: "Mantenimiento general", desc: "Revisiones preventivas y mantenimiento para evitar averías costosas." },
];

const Services = () => {
  const ref = useFadeIn();

  return (
    <section id="servicios" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            Nuestros <span className="text-gradient">Servicios</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Soluciones completas de fontanería con garantía y profesionalidad
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="fade-in group bg-card rounded-2xl p-8 shadow-card border border-border/50 hover:border-primary/40 hover:shadow-glow transition-all duration-500 cursor-default"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <s.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
