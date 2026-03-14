import { Cloud, Server, Shield, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="gradient-hero relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Floating decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 opacity-10 animate-float">
          <Cloud size={80} className="text-primary-foreground" />
        </div>
        <div className="absolute top-40 right-20 opacity-10 animate-float" style={{ animationDelay: "1s" }}>
          <Server size={60} className="text-primary-foreground" />
        </div>
        <div className="absolute bottom-32 left-1/4 opacity-10 animate-float" style={{ animationDelay: "2s" }}>
          <Shield size={50} className="text-primary-foreground" />
        </div>
        <div className="absolute bottom-20 right-1/3 opacity-10 animate-float" style={{ animationDelay: "0.5s" }}>
          <Zap size={45} className="text-primary-foreground" />
        </div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-5 py-2 mb-8">
            <Cloud size={18} className="text-gcp-yellow" />
            <span className="text-primary-foreground/90 text-sm font-medium">Google Cloud Platform</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Domina{" "}
            <span className="text-gcp-yellow">Google Cloud</span>
            <br />
            Platform
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Curso completo desde los fundamentos hasta proyectos avanzados con Compute Engine, redes, seguridad y escalabilidad.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="#modulos" className="inline-flex items-center gap-2 bg-gcp-yellow text-foreground font-bold px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-lg">
              <Zap size={20} />
              Comenzar Curso
            </a>
            <a href="#conclusion" className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground font-semibold px-8 py-4 rounded-full transition-all hover:bg-primary-foreground/20">
              Ver Conclusión
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
            {[
              { value: "5", label: "Módulos" },
              { value: "100%", label: "Práctico" },
              { value: "GCP", label: "Certificación" },
              { value: "∞", label: "Acceso" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gcp-yellow">{stat.value}</div>
                <div className="text-primary-foreground/60 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
