import { useState } from "react";
import { Phone, Mail, MessageCircle, Send } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const Contact = () => {
  const ref = useFadeIn();
  const [form, setForm] = useState({ nombre: "", telefono: "", mensaje: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola, soy ${form.nombre}. Mi teléfono: ${form.telefono}. ${form.mensaje}`;
    window.open(`https://wa.me/34623219536?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contacto" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            <span className="text-gradient">Contacto</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="fade-in space-y-6">
            <a
              href="tel:+34623219536"
              className="flex items-center gap-4 bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:border-primary/40 hover:shadow-glow transition-all"
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-bold">Teléfono</p>
                <p className="text-primary font-semibold">+34 623 21 95 36</p>
              </div>
            </a>

            <a
              href="https://wa.me/34623219536?text=Hola%2C%20necesito%20un%20fontanero"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:border-primary/40 hover:shadow-glow transition-all"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "hsl(142 70% 40%)" }}>
                <MessageCircle className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <p className="font-bold">WhatsApp</p>
                <p className="font-semibold text-primary">Escríbenos por WhatsApp</p>
              </div>
            </a>

            <a
              href="mailto:info@iglesiasvaquero.es"
              className="flex items-center gap-4 bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:border-primary/40 hover:shadow-glow transition-all"
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-bold">Email</p>
                <p className="text-muted-foreground">info@iglesiasvaquero.es</p>
              </div>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="fade-in bg-card rounded-2xl p-8 shadow-card border border-border/50 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Nombre</label>
              <input
                type="text"
                required
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className="w-full bg-secondary rounded-xl px-4 py-3 text-foreground border border-border/50 focus:border-primary focus:outline-none transition-colors"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Teléfono</label>
              <input
                type="tel"
                required
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                className="w-full bg-secondary rounded-xl px-4 py-3 text-foreground border border-border/50 focus:border-primary focus:outline-none transition-colors"
                placeholder="Tu teléfono"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Mensaje</label>
              <textarea
                required
                rows={4}
                value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                className="w-full bg-secondary rounded-xl px-4 py-3 text-foreground border border-border/50 focus:border-primary focus:outline-none transition-colors resize-none"
                placeholder="Describe tu problema o servicio que necesitas"
              />
            </div>
            <button
              type="submit"
              className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            >
              <Send className="w-5 h-5" />
              {sent ? "¡Enviado!" : "Enviar mensaje"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
