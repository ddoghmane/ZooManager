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

const navigation = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard, end: true },
  { to: "/gestion/animaux", label: "Animaux", icon: PawPrint },
  { to: "/gestion/especes", label: "Espèces", icon: Bird },
  { to: "/gestion/habitats", label: "Habitats", icon: Trees },
  { to: "/gestion/affectations", label: "Affectations", icon: MapPin },
  { to: "/gestion/comportements", label: "Comportements", icon: Activity },
  { to: "/gestion/observations", label: "Observations", icon: ClipboardList },
  { to: "/gestion/facteurs", label: "Facteurs environnementaux", icon: Thermometer },
  { to: "/gestion/mesures", label: "Mesures", icon: Waves },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><PawPrint size={25} /></div>
        <div>
          <h1>ZooManager</h1>
          <span>Gestion zoologique</span>
        </div>
      </div>

      <div className="nav-heading">MENU PRINCIPAL</div>

      <nav className="navigation">
        {navigation.map((item) => {
          const Icon = item.icon;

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
