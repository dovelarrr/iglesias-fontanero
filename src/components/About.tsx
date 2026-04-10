import { Award, Heart, MapPin, Wrench } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";
import logo from "@/assets/logo.png";

const About = () => {
  const ref = useFadeIn();

  return (
    <section id="nosotros" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="fade-in flex justify-center">
            <div className="glass rounded-3xl p-12 shadow-glow">
              <img src={logo} alt="Iglesias Vaquero Fontanería" className="w-64 h-auto mx-auto" loading="lazy" />
            </div>
          </div>
          <div className="fade-in">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
              Sobre <span className="text-gradient">nosotros</span>
            </h2>
            <p className="text-foreground/80 leading-relaxed mb-8">
              En Iglesias Vaquero Fontanería llevamos más de 15 años ofreciendo soluciones de fontanería en A Coruña y alrededores. Nos caracteriza el trato cercano, la honestidad y un compromiso total con la satisfacción de nuestros clientes.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Award, text: "+15 años de experiencia" },
                { icon: Wrench, text: "Todo tipo de trabajos" },
                { icon: Heart, text: "Trato cercano y honesto" },
                { icon: MapPin, text: "Servicio en A Coruña" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <item.icon className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-foreground/80">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
