
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  PawPrint,
  Bird,
  Thermometer,
  Activity,
  ClipboardList,
  Trees,
  Waves,
  MapPin,
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";

const navigation = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard, end: true },
  { to: "/gestion/animaux", label: "Animaux", icon: PawPrint },
  {
    to: "/gestion/especes",
    label: "Espèces",
    icon: Bird,
    lectureSeuleSoigneur: true,
  },
  { to: "/gestion/habitats", label: "Habitats", icon: Trees },
  { to: "/gestion/affectations", label: "Affectations", icon: MapPin },
  { to: "/gestion/comportements", label: "Comportements", icon: Activity },
  { to: "/gestion/observations", label: "Observations", icon: ClipboardList },
  {
    to: "/gestion/facteurs",
    label: "Facteurs environnementaux",
    icon: Thermometer,
    lectureSeuleSoigneur: true,
  },
  { to: "/gestion/mesures", label: "Mesures", icon: Waves },
];

export default function Sidebar() {
  const { utilisateur } = useAuth();

  const estSoigneur = utilisateur?.role === "soigneur";

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <PawPrint size={25} />
        </div>

        <div>
          <h1>ZooManager</h1>
          <span>Gestion zoologique</span>
        </div>
      </div>

      <div className="nav-heading">MENU PRINCIPAL</div>

      <nav className="navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          const lectureSeule =
            estSoigneur && item.lectureSeuleSoigneur;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />

              <span>{item.label}</span>

              {lectureSeule && (
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: "10px",
                    color: "#718096",
                    whiteSpace: "nowrap",
                  }}
                >
                  Lecture seule
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <span className="status-dot" />
        API ZooManager
        <span className="online-label">Connectée à configurer</span>
      </div>
    </aside>
  );
}

