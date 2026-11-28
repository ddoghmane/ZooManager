import { Outlet, useLocation } from "react-router-dom";
import { Bell, Search } from "lucide-react";
import Sidebar from "./Sidebar";

const pageTitles: Record<string, string> = {
  "/": "Tableau de bord",
  "/gestion/animaux": "Gestion des animaux",
  "/gestion/especes": "Gestion des espèces",
  "/gestion/habitats": "Gestion des habitats",
  "/gestion/affectations": "Affectations des habitats",
  "/gestion/comportements": "Gestion des comportements",
  "/gestion/observations": "Observations comportementales",
  "/gestion/facteurs": "Facteurs environnementaux",
  "/gestion/mesures": "Mesures environnementales",
};

export default function Layout() {
  const location = useLocation();
  const title = pageTitles[location.pathname] ?? "ZooManager";

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">ZooManager / Application</span>
            <h2>{title}</h2>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Recherche">
              <Search size={19} />
            </button>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="user-avatar">ZM</div>
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
