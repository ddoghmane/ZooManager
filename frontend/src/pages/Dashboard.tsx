import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  PawPrint, Bird, Trees, MapPin, Activity, ClipboardList,
  Thermometer, Waves, ArrowUpRight, ShieldCheck, RefreshCw,
} from "lucide-react";
import { getAnimaux } from "../services/animal.service";
import { getEspeces } from "../services/espece.service";
import { getHabitats } from "../services/habitat.service";
import { getAffectations } from "../services/affectation.service";
import { getObservations } from "../services/observation.service";
import { getMesures } from "../services/mesure.service";
import type { Animal } from "../types/animal";
import type { Espece } from "../types/espece";
import type { Habitat } from "../types/habitat";
import type { Affectation } from "../types/affectation";
import type { Observation } from "../types/observation";
import type { Mesure } from "../types/mesure";

const modules = [
  { title: "Animaux", description: "Dossiers individuels et statut du parc", path: "/gestion/animaux", icon: PawPrint, tone: "green" },
  { title: "Espèces", description: "Référentiel zoologique et conservation", path: "/gestion/especes", icon: Bird, tone: "blue" },
  { title: "Habitats", description: "Espaces de vie et caractéristiques", path: "/gestion/habitats", icon: Trees, tone: "olive" },
  { title: "Affectations", description: "Historique des mouvements et habitats", path: "/gestion/affectations", icon: MapPin, tone: "orange" },
  { title: "Comportements", description: "Référentiel des comportements", path: "/gestion/comportements", icon: Activity, tone: "purple" },
  { title: "Observations", description: "Suivi comportemental des individus", path: "/gestion/observations", icon: ClipboardList, tone: "blue" },
  { title: "Facteurs environnementaux", description: "Paramètres suivis dans les habitats", path: "/gestion/facteurs", icon: Thermometer, tone: "orange" },
  { title: "Mesures environnementales", description: "Relevés et historique des mesures", path: "/gestion/mesures", icon: Waves, tone: "olive" },
];

export default function Dashboard() {
  const [data, setData] = useState({ animaux: [] as Animal[], especes: [] as Espece[], habitats: [] as Habitat[], affectations: [] as Affectation[], observations: [] as Observation[], mesures: [] as Mesure[] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function refresh() {
    setLoading(true);
    setError(false);
    try {
      const [animaux, especes, habitats, affectations, observations, mesures] = await Promise.all([
        getAnimaux(), getEspeces(), getHabitats(), getAffectations(), getObservations(), getMesures(),
      ]);
      setData({ animaux, especes, habitats, affectations, observations, mesures });
    } catch {
      setError(true);
    } finally { setLoading(false); }
  }

  useEffect(() => { void refresh(); }, []);

  const actifs = data.animaux.filter((animal) => animal.statut?.toLowerCase() === "actif").length;
  const affectationsActives = data.affectations.filter((a) => !a.date_fin).length;
  const latestObservations = [...data.observations].sort((a, b) => String(b.date_observation).localeCompare(String(a.date_observation))).slice(0, 4);

  return (
    <div className="dashboard">
      <section className="dashboard-hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> PILOTAGE DE L'ÉTABLISSEMENT</span>
          <h1>La vie du parc,<br /><em>en un seul regard.</em></h1>
          <p>Retrouvez les informations essentielles sur vos animaux, leurs habitats et le suivi quotidien de votre établissement.</p>
          <Link className="hero-link" to="/gestion/animaux">Accéder au registre animalier <ArrowUpRight size={17} /></Link>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="hero-sun"/><div className="hero-circle hero-circle-one"/><div className="hero-circle hero-circle-two"/><PawPrint className="hero-paw" size={112}/><span className="hero-art-caption">SUIVI • BIEN-ÊTRE • ENVIRONNEMENT</span></div>
      </section>

      <div className="dashboard-section-title">
        <div><span className="eyebrow">VUE D'ENSEMBLE</span><h2>Indicateurs du parc</h2><p>Données issues des modules actuellement connectés.</p></div>
        <button className="refresh-button" onClick={() => void refresh()} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Actualiser</button>
      </div>
      {error && <div className="dashboard-alert">Impossible de récupérer toutes les données. Vérifiez que l'API ZooManager est démarrée, puis actualisez.</div>}

      <div className="metrics-grid">
        <article className="metric-card metric-primary"><div className="metric-top"><span>Animaux enregistrés</span><span className="metric-icon"><PawPrint size={19}/></span></div><strong>{loading ? "—" : data.animaux.length}</strong><small>{loading ? "Chargement…" : `${actifs} avec le statut « Actif »`}</small></article>
        <article className="metric-card"><div className="metric-top"><span>Espèces référencées</span><span className="metric-icon blue"><Bird size={19}/></span></div><strong>{loading ? "—" : data.especes.length}</strong><small>Fiches espèces dans le référentiel</small></article>
        <article className="metric-card"><div className="metric-top"><span>Habitats</span><span className="metric-icon olive"><Trees size={19}/></span></div><strong>{loading ? "—" : data.habitats.length}</strong><small>Espaces enregistrés dans le parc</small></article>
        <article className="metric-card"><div className="metric-top"><span>Affectations en cours</span><span className="metric-icon orange"><MapPin size={19}/></span></div><strong>{loading ? "—" : affectationsActives}</strong><small>Historique sans date de fin</small></article>
      </div>

      <div className="dashboard-lower-grid">
        <section className="dashboard-panel modules-panel"><div className="panel-heading"><div><span className="eyebrow">ESPACE OPÉRATIONNEL</span><h2>Modules de gestion</h2></div><span className="panel-count">08</span></div><div className="module-grid">{modules.map((module) => { const Icon = module.icon; return <Link to={module.path} className="module-card" key={module.path}><span className={`module-icon ${module.tone}`}><Icon size={20}/></span><span className="module-card-copy"><strong>{module.title}</strong><small>{module.description}</small></span><ArrowUpRight className="module-arrow" size={17}/></Link>; })}</div></section>
        <aside className="dashboard-side-column">
          <section className="dashboard-panel activity-panel"><div className="panel-heading"><div><span className="eyebrow">TERRAIN</span><h2>Dernières observations</h2></div><ClipboardList size={19}/></div>{loading ? <p className="panel-empty">Chargement des observations…</p> : latestObservations.length === 0 ? <p className="panel-empty">Aucune observation enregistrée pour le moment.</p> : <div className="activity-list">{latestObservations.map((observation) => <div className="activity-item" key={observation.id_observation}><span className="activity-marker"/><div><strong>{observation.nom_animal || `Animal #${observation.id_animal}`}</strong><p>{observation.libelle_comportement || "Observation"} · {observation.intensite || "Intensité non précisée"}</p><small>{new Date(observation.date_observation).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</small></div></div>)}</div>}<Link className="panel-footer-link" to="/gestion/observations">Consulter les observations <ArrowUpRight size={15}/></Link></section>
          <section className="integrity-card"><span className="integrity-icon"><ShieldCheck size={21}/></span><div><strong>Un suivi centralisé</strong><p>{loading ? "Connexion aux données…" : `${data.observations.length} observations et ${data.mesures.length} mesures enregistrées.`}</p></div></section>
        </aside>
      </div>
    </div>
  );
}
