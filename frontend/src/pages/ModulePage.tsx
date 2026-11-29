import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Database, RefreshCw } from "lucide-react";
import AnimauxPage from "./AnimauxPage";
import { getEspeces } from "../services/espece.service";
import { getHabitats } from "../services/habitat.service";
import { getAffectations } from "../services/affectation.service";
import { getComportements } from "../services/comportement.service";
import { getObservations } from "../services/observation.service";
import { getFacteurs } from "../services/facteur.service";
import { getMesures } from "../services/mesure.service";

const configs: Record<string, { title: string; description: string; load: () => Promise<unknown[]>; columns: { key: string; label: string }[] }> = {
  especes: { title: "Référentiel des espèces", description: "Espèces présentes ou suivies par votre établissement.", load: getEspeces, columns: [{key:"nom_commun",label:"Nom commun"},{key:"nom_scientifique",label:"Nom scientifique"},{key:"famille",label:"Famille"},{key:"statut_conservation",label:"Conservation"}] },
  habitats: { title: "Gestion des habitats", description: "Espaces de vie, caractéristiques et état des habitats du parc.", load: getHabitats, columns: [{key:"nom_habitat",label:"Habitat"},{key:"type_habitat",label:"Type"},{key:"superficie_m2",label:"Superficie (m²)"},{key:"localisation",label:"Localisation"},{key:"statut_habitat",label:"Statut"}] },
  affectations: { title: "Affectations des habitats", description: "Historique des installations et mouvements entre habitats.", load: getAffectations, columns: [{key:"nom_animal",label:"Animal"},{key:"nom_habitat",label:"Habitat"},{key:"date_debut",label:"Depuis le"},{key:"date_fin",label:"Jusqu'au"},{key:"motif",label:"Motif"}] },
  comportements: { title: "Référentiel des comportements", description: "Comportements utilisés lors du suivi des individus.", load: getComportements, columns: [{key:"libelle_comportement",label:"Comportement"},{key:"categorie_comportement",label:"Catégorie"},{key:"description_comportement",label:"Description"}] },
  observations: { title: "Observations comportementales", description: "Notes de terrain associées aux animaux et à leurs comportements.", load: getObservations, columns: [{key:"date_observation",label:"Date"},{key:"nom_animal",label:"Animal"},{key:"libelle_comportement",label:"Comportement"},{key:"intensite",label:"Intensité"},{key:"contexte_observation",label:"Contexte"}] },
  facteurs: { title: "Facteurs environnementaux", description: "Paramètres susceptibles d'influencer les conditions de vie dans les habitats.", load: getFacteurs, columns: [{key:"libelle",label:"Facteur"},{key:"categorie",label:"Catégorie"},{key:"niveau_influence",label:"Influence"},{key:"description_facteur",label:"Description"}] },
  mesures: { title: "Mesures environnementales", description: "Relevés effectués dans les différents habitats du parc.", load: getMesures, columns: [{key:"date_heure",label:"Date du relevé"},{key:"nom_habitat",label:"Habitat"},{key:"libelle_facteur",label:"Paramètre"},{key:"valeur",label:"Valeur"},{key:"unite",label:"Unité"},{key:"commentaire",label:"Commentaire"}] },
};

function display(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "string" && /^\d{4}-\d\d-\d\dT/.test(value)) return new Date(value).toLocaleString("fr-FR");
  return String(value);
}

export default function ModulePage() {
  const { module } = useParams();
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const config = module ? configs[module] : undefined;

  async function load() {
    if (!config) return;
    setLoading(true); setError("");
    try { setRows(await config.load() as Record<string, unknown>[]); }
    catch { setError("Les données ne sont pas accessibles. Vérifiez que le backend est démarré."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, [module]);

  if (module === "animaux") return <AnimauxPage />;
  if (!config) return <div className="module-empty"><h2>Module introuvable</h2><Link to="/">Retour au tableau de bord</Link></div>;

  return <div className="data-module">
    <div className="data-module-heading"><div><span className="eyebrow">GESTION ZOOLOGIQUE</span><h1>{config.title}</h1><p>{config.description}</p></div><button className="refresh-button" onClick={() => void load()} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Actualiser</button></div>
    {error && <div className="dashboard-alert">{error}</div>}
    <section className="dashboard-panel data-table-panel"><div className="panel-heading"><div><span className="eyebrow">REGISTRE</span><h2>{config.title}</h2></div><span className="panel-count">{loading ? "…" : rows.length}</span></div>
      {loading ? <p className="panel-empty">Chargement des données…</p> : rows.length === 0 ? <div className="module-empty"><Database size={30}/><h3>Aucune donnée enregistrée</h3><p>Les enregistrements apparaîtront ici lorsqu'ils seront ajoutés.</p></div> : <div className="data-table-scroll"><table className="data-table"><thead><tr>{config.columns.map((col) => <th key={col.key}>{col.label}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={String(row.id_espece ?? row.id_habitat ?? row.id_affectation ?? row.id_comportement ?? row.id_observation ?? row.id_facteur ?? row.id_mesure ?? index)}>{config.columns.map((col) => <td key={col.key}>{display(row[col.key])}</td>)}</tr>)}</tbody></table></div>}
    </section>
    <p className="module-note"><Database size={14}/> Consultation des données existantes. Les opérations de création et de modification seront ajoutées dans les écrans métier dédiés.</p>
  </div>;
}
