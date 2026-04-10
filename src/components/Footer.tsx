import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-16 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <img src={logo} alt="Iglesias Vaquero Fontanería" className="h-16 w-auto mb-4" loading="lazy" />
            <p className="text-muted-foreground text-sm">
              Fontanería profesional en A Coruña. Más de 15 años de experiencia a tu servicio.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-primary">Servicios</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Reparaciones urgentes</li>
              <li>Instalaciones</li>
              <li>Reformas de baños</li>
              <li>Desatascos</li>
              <li>Mantenimiento</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-primary">Contacto</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+34623219536" className="hover:text-primary transition-colors">+34 623 21 95 36</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:info@iglesiasvaquero.es" className="hover:text-primary transition-colors">info@iglesiasvaquero.es</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                A Coruña, Galicia
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-primary">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Aviso legal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Política de privacidad</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Iglesias Vaquero Fontanería. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
