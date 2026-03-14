import { Cloud, Server, Settings, Shield, Rocket } from "lucide-react";
import ModuleCard from "./ModuleCard";

const modules = [
  {
    number: 1,
    title: "Fundamentos Esenciales de Google Cloud Platform (GCP)",
    description: "Comprende la arquitectura base de GCP, sus servicios principales, la consola, Cloud Shell, IAM y la gestión de proyectos y facturación.",
    icon: Cloud,
    color: "#4285F4",
    topics: [
      { title: "¿Qué es la Computación en la Nube?", description: "Modelos de servicio (IaaS, PaaS, SaaS), ventajas y casos de uso empresarial." },
      { title: "Arquitectura Global de GCP", description: "Regiones, zonas, puntos de presencia (PoPs) y red global de Google." },
      { title: "Consola de Google Cloud y Cloud Shell", description: "Navegación, paneles de control, Cloud Shell con editor integrado y gcloud CLI." },
      { title: "Gestión de Proyectos y Facturación", description: "Creación de proyectos, jerarquía organizacional, cuentas de facturación y alertas de presupuesto." },
      { title: "IAM - Identity and Access Management", description: "Roles, políticas, cuentas de servicio y principio de menor privilegio." },
      { title: "Servicios Fundamentales de GCP", description: "Visión general de Compute, Storage, Networking, Big Data y Machine Learning." },
    ],
  },
  {
    number: 2,
    title: "Inmersión en Compute Engine - El Corazón de las Máquinas Virtuales",
    description: "Aprende a crear, configurar y gestionar máquinas virtuales con Compute Engine, incluyendo tipos de máquina, discos y snapshots.",
    icon: Server,
    color: "#EA4335",
    topics: [
      { title: "¿Qué es Compute Engine?", description: "Servicio IaaS de GCP, comparativa con otros proveedores y casos de uso ideales." },
      { title: "Tipos de Máquinas Virtuales", description: "General purpose (E2, N2), compute-optimized (C2), memory-optimized (M2) y GPU." },
      { title: "Creación de VMs paso a paso", description: "Configuración desde consola y línea de comandos con gcloud compute instances create." },
      { title: "Imágenes y Sistemas Operativos", description: "Imágenes públicas, custom images, image families y marketplace." },
      { title: "Discos Persistentes y SSD Local", description: "Tipos de disco, rendimiento, snapshots y políticas de respaldo." },
      { title: "Conexión SSH y administración remota", description: "SSH desde consola, gcloud ssh, claves SSH y Serial Console." },
    ],
  },
  {
    number: 3,
    title: "Administración Avanzada y Escalabilidad",
    description: "Domina los grupos de instancias, autoescalado, balanceo de carga, templates y estrategias de alta disponibilidad.",
    icon: Settings,
    color: "#FBBC04",
    topics: [
      { title: "Instance Templates", description: "Creación de plantillas reutilizables para estandarizar configuraciones de VM." },
      { title: "Managed Instance Groups (MIG)", description: "Grupos administrados, autohealing, rolling updates y canary deployments." },
      { title: "Autoescalado", description: "Políticas de escalado basadas en CPU, métricas personalizadas y schedules." },
      { title: "Balanceadores de Carga", description: "HTTP(S) LB, TCP/UDP LB, Internal LB, SSL Proxy y configuración avanzada." },
      { title: "Preemptible y Spot VMs", description: "Instancias de bajo costo, casos de uso, manejo de interrupciones y best practices." },
      { title: "Reservas y Descuentos por Uso Sostenido", description: "Committed Use Discounts (CUDs), reservations y optimización de costos." },
    ],
  },
  {
    number: 4,
    title: "Redes, Seguridad y Operaciones en Profundidad",
    description: "Explora VPC, firewalls, Cloud NAT, VPN, monitoreo con Cloud Operations y prácticas de seguridad avanzadas.",
    icon: Shield,
    color: "#34A853",
    topics: [
      { title: "VPC (Virtual Private Cloud)", description: "Redes VPC, subredes, rutas, modos auto y custom y peering de VPC." },
      { title: "Reglas de Firewall", description: "Ingress/egress rules, tags de red, service accounts como targets y logging." },
      { title: "Cloud NAT y Cloud DNS", description: "Acceso a internet sin IPs públicas, configuración DNS y zonas privadas." },
      { title: "Cloud VPN y Cloud Interconnect", description: "Conectividad híbrida, VPN HA, Dedicated Interconnect y Partner Interconnect." },
      { title: "Cloud Operations Suite", description: "Cloud Monitoring, Logging, Trace, Debugger, Profiler y alertas." },
      { title: "Seguridad: Encryption, Shielded VMs, OS Login", description: "Encryption at rest y in transit, Shielded VMs, OS Login y Security Command Center." },
    ],
  },
  {
    number: 5,
    title: "Proyecto Final y Rutas de Aprendizaje Continuo",
    description: "Integra todos los conocimientos en un proyecto completo desplegado en GCP con alta disponibilidad, monitoreo y CI/CD.",
    icon: Rocket,
    color: "#4285F4",
    topics: [
      { title: "Diseño de Arquitectura del Proyecto", description: "Planificación de infraestructura multi-tier con diagramas y requisitos." },
      { title: "Despliegue de Infraestructura Completa", description: "VPC, subredes, firewall rules, instance templates y MIGs." },
      { title: "Configuración de Balanceo y SSL", description: "HTTPS Load Balancer con certificado SSL, health checks y CDN." },
      { title: "Monitoreo y Alertas", description: "Dashboards personalizados, métricas, uptime checks y notificaciones." },
      { title: "CI/CD con Cloud Build", description: "Pipelines de integración y despliegue continuo, triggers y Cloud Source Repos." },
      { title: "Certificaciones y Rutas de Aprendizaje", description: "Associate Cloud Engineer, Professional Cloud Architect, recursos y labs." },
    ],
  },
];

const ModulesSection = () => {
  return (
    <section id="modulos" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-bold text-primary bg-primary/10 px-4 py-2 rounded-full mb-4">
            Plan de Estudios
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Contenido del Curso
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            5 módulos completos que te llevarán desde los fundamentos hasta la implementación profesional en Google Cloud.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-5">
          {modules.map((mod) => (
            <ModuleCard key={mod.number} {...mod} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModulesSection;
