import { Cloud } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-6 text-center space-y-3">
        <Cloud size={28} className="mx-auto text-primary mb-4" />
        <p className="text-background/70 text-sm">
          © 2026 | Creado por Profesor Bill Papas
        </p>
        <p className="text-background/50 text-sm">
          © 2026 | Todos los Derechos Reservados
        </p>
      </div>
    </footer>
  );
};

export default Footer;
