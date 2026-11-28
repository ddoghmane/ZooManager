import { Link } from "react-router-dom";
import {
  PawPrint,
  Bird,
  Trees,
  MapPin,
  Activity,
  ClipboardList,
  Thermometer,
  Waves,
  ArrowRight,
} from "lucide-react";

const modules = [
  {
    title: "Animaux",
    description: "Consulter et gérer les animaux du zoo.",
    path: "/gestion/animaux",
    icon: PawPrint,
  },
  {
    title: "Espèces",
    description: "Gérer les espèces et leurs informations.",
    path: "/gestion/especes",
    icon: Bird,
  },
  {
    title: "Habitats",
    description: "Organiser les espaces de vie des animaux.",
    path: "/gestion/habitats",
    icon: Trees,
  },
  {
    title: "Affectations",
    description: "Suivre les affectations des animaux.",
    path: "/gestion/affectations",
    icon: MapPin,
  },
  {
    title: "Comportements",
    description: "Consulter le référentiel des comportements.",
    path: "/gestion/comportements",
    icon: Activity,
  },
  {
    title: "Observations",
    description: "Suivre les observations comportementales.",
    path: "/gestion/observations",
    icon: ClipboardList,
  },
  {
    title: "Facteurs environnementaux",
    description: "Gérer les facteurs qui influencent les habitats.",
    path: "/gestion/facteurs",
    icon: Thermometer,
  },
  {
    title: "Mesures environnementales",
    description: "Consulter les mesures relevées dans les habitats.",
    path: "/gestion/mesures",
    icon: Waves,
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="welcome-panel">
        <div>
          <span className="eyebrow">ESPACE DE GESTION</span>
          <h1>Bienvenue sur ZooManager</h1>
          <p>
            Gérez les animaux, les habitats et le suivi environnemental
            de votre parc zoologique depuis un seul endroit.
          </p>
        </div>
        <div className="welcome-icon"><PawPrint size={76} /></div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">VOTRE ESPACE DE TRAVAIL</span>
          <h2>Modules de gestion</h2>
        </div>
        <span className="module-count">8 modules</span>
      </div>

      <div className="module-grid">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Link to={module.path} className="module-card" key={module.path}>
              <div className="module-icon"><Icon size={23} /></div>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <span className="card-link">
                Accéder au module <ArrowRight size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
