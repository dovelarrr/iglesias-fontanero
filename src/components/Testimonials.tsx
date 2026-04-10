import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const testimonials = [
  { name: "David Martínez Quiroga", text: "Me dio confianza desde el primer momento. Llegó puntual y diagnosticó el problema en minutos. Antes de empezar, me explicó todo. El trabajo quedó excelente, se nota la experiencia y el cuidado en cada detalle. Muy recomendable!" },
  { name: "Santiago Gonzalez", text: "Tuve una excelente experiencia con este fontanero. Desde el primer contacto fue muy atento, explicó las opciones disponibles y se puso manos a la obra enseguida. El trabajo quedó perfecto y se nota que cuida mucho los detalles." },
  { name: "sonia t.", text: "Muy recomendable. Trabaja muy bien, limpio, ordenado y a buen precio. Cuando vuelva a necesitar un fontanero repetiré sin dudarlo." },
  { name: "Brais Rabade", text: "Servicio rápido y profesional. Fue puntual, resolvió el problema eficazmente y dejó todo limpio. Muy recomendable." },
  { name: "debora fariña doval", text: "Me cambió una bañera por un plato de ducha y se encargó de todo. Fue rápido, limpio y económico. Muy recomendable." },
  { name: "Nathalia Bisay", text: "Quedé realmente impresionada con su trabajo. Llegó puntual, identificó el problema rápido y lo solucionó de manera eficiente. Gran profesional." },
  { name: "Sánchez Vázquez Álvaro", text: "Grandísimo profesional. Muy rápido, todo muy limpio y muy atento. Repetiré sin duda." },
  { name: "Natalie Aguirre", text: "Rafa ha sido un gran profesional. Transparencia total. Lo recomiendo 100%." },
  { name: "Diego Muiños", text: "Puntual, rápido, eficaz y detallista. Muy contentos con el resultado." },
  { name: "Joselo Fernandez", text: "Muy profesional, serio y con muchísima experiencia. Gran fontanero." },
  { name: "Carmen Martínez", text: "Muy atento y servicial. Trabajo excelente. Lo recomiendo." },
  { name: "Cristina Gomez Torre", text: "Muy responsable y profesional. Resolución rápida y eficaz." },
  { name: "Fabricio Berretta", text: "Más de 15 años trabajando con él. Profesional completo, honesto y con buenos precios." },
  { name: "Santii Pérez", text: "Profesional resolutivo y eficaz. Muy recomendable." },
  { name: "Ilona Ananyeva", text: "Gran profesional. Trabajo bien realizado y en plazo." },
  { name: "Almudena Pallas Traba", text: "Reforma completa de baño. Muy formal y con buenas ideas. 100% recomendable." },
  { name: "Noelia Mañana", text: "Muy atento, amable y educado. Resolvió todo perfectamente." },
  { name: "Adrián Ferreiro", text: "Me ofrecieron el mejor presupuesto. Instalación completa rápida y con buenos materiales." },
  { name: "Laura P. Palermo", text: "Excelente trato y trabajo. Muy rápido y meticuloso." },
];

const Testimonials = () => {
  const ref = useFadeIn();
  const [current, setCurrent] = useState(0);
  const itemsPerPage = typeof window !== "undefined" && window.innerWidth >= 768 ? 3 : 1;
  const maxIndex = Math.ceil(testimonials.length / itemsPerPage) - 1;

  const next = useCallback(() => setCurrent((c) => (c >= maxIndex ? 0 : c + 1)), [maxIndex]);
  const prev = () => setCurrent((c) => (c <= 0 ? maxIndex : c - 1));

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const visible = testimonials.slice(current * itemsPerPage, current * itemsPerPage + itemsPerPage);

  return (
    <section id="testimonios" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            Lo que dicen nuestros <span className="text-gradient">clientes</span>
          </h2>
        </div>

        <div className="fade-in relative">
          <div className="grid md:grid-cols-3 gap-6">
            {visible.map((t, i) => (
              <div
                key={`${current}-${i}`}
                className="bg-card rounded-2xl p-8 shadow-card border border-border/50 transition-all duration-500"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 text-sm leading-relaxed italic">"{t.text}"</p>
                <p className="font-bold text-primary">{t.name}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:shadow-glow hover:border-primary/40 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "gradient-primary w-8" : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:shadow-glow hover:border-primary/40 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
