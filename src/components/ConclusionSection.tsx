import { Award, ArrowRight } from "lucide-react";

const ConclusionSection = () => {
  return (
    <section id="conclusion" className="gradient-conclusion py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
        backgroundSize: "30px 30px"
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gcp-yellow/20 mb-8">
            <Award size={40} className="text-gcp-yellow" />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-8">
            Conclusión
          </h2>

          <div className="space-y-6 text-primary-foreground/85 text-base md:text-lg leading-relaxed">
            <p>
              Te proporciono una base sólida y práctica sobre <strong className="text-gcp-yellow">Google Cloud Platform</strong> y su servicio de máquinas virtuales, <strong className="text-gcp-yellow">Compute Engine</strong>.
            </p>
            <p>
              Ahora posees las habilidades para diseñar, desplegar, administrar y monitorear infraestructura escalable y segura en la nube de Google.
            </p>
            <p>
              Has recorrido el camino desde la comprensión de conceptos fundamentales hasta la implementación de un proyecto complejo que integra múltiples servicios.
            </p>
            <p>
              Este conocimiento es un activo invaluable en el panorama tecnológico actual y te abre las puertas a especializaciones más avanzadas en <strong className="text-primary-foreground">arquitectura, DevOps, redes o ingeniería de datos</strong> dentro de GCP.
            </p>
          </div>

          <div className="mt-12">
            <a
              href="#modulos"
              className="inline-flex items-center gap-2 bg-gcp-yellow text-foreground font-bold px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-lg"
            >
              Repasar Módulos
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConclusionSection;
