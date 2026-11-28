
import { useParams } from "react-router-dom";
import { Construction } from "lucide-react";
import AnimauxPage from "./AnimauxPage";

const moduleInfo: Record<string, { title: string; description: string }> = {
  animaux: {
    title: "Gestion des animaux",
    description: "Consulter, ajouter, modifier et supprimer les animaux.",
  },
  especes: {
    title: "Gestion des espèces",
    description: "Gérer les espèces et leurs caractéristiques.",
  },
  habitats: {
    title: "Gestion des habitats",
    description: "Gérer les habitats et leurs caractéristiques.",
  },
  affectations: {
    title: "Affectations des habitats",
    description: "Suivre les périodes d'affectation des animaux.",
  },
  comportements: {
    title: "Gestion des comportements",
    description: "Gérer le référentiel des comportements.",
  },
  observations: {
    title: "Observations comportementales",
    description: "Consulter et gérer les observations des animaux.",
  },
  facteurs: {
    title: "Facteurs environnementaux",
    description: "Gérer les facteurs environnementaux.",
  },
  mesures: {
    title: "Mesures environnementales",
    description: "Consulter et gérer les mesures des habitats.",
  },
};

export default function ModulePage() {
  const { module } = useParams();
  const info = module ? moduleInfo[module] : undefined;

  if (!info) {
    return <h2>Module introuvable</h2>;
  }

  if (module === "animaux") {
    return <AnimauxPage />;
  }

  return (
    <div className="module-page">
      <div className="module-placeholder">
        <Construction size={36} />
        <h2>{info.title}</h2>
        <p>{info.description}</p>
        <span>Ce module sera bientôt connecté à la base de données.</span>
      </div>
    </div>
  );
}

