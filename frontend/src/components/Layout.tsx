
import { Outlet, useLocation, Link, useNavigate } from "react-router-dom";

import { Bell, Search, PawPrint, LogOut } from "lucide-react";

import Sidebar from "./Sidebar";
import { useAuth } from "../contexts/AuthContext";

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
  const navigate = useNavigate();

  const { utilisateur, deconnexion } = useAuth();

  const title = pageTitles[location.pathname] ?? "ZooManager";

  function gererDeconnexion() {
    deconnexion();
    navigate("/connexion", { replace: true });
  }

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
            <Link
              to="/visiteurs"
              aria-label="Découvrir le zoo - Espace visiteurs"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 14px",
                borderRadius: "10px",
                background: "#e8f3e9",
                color: "#245b35",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "13px",
                whiteSpace: "nowrap",
              }}
            >
              <PawPrint size={17} />
              Découvrir le zoo
            </Link>

            <button className="icon-button" aria-label="Recherche">
              <Search size={19} />
            </button>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                marginLeft: "8px",
              }}
            >
              <div className="user-avatar">
                {utilisateur?.nom?.charAt(0).toUpperCase() ?? "U"}
              </div>

              <div style={{ display: "flex", flexDirection: "column" }}>
                <strong style={{ fontSize: "13px" }}>
                  {utilisateur?.nom ?? "Utilisateur"}
                </strong>
                <span style={{ fontSize: "11px", color: "#718096" }}>
                  {utilisateur?.role === "admin" ? "Administrateur" : "Soigneur"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={gererDeconnexion}
              aria-label="Se déconnecter"
              title="Se déconnecter"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "7px",
                padding: "10px 12px",
                marginLeft: "8px",
                border: "1px solid #e2e8f0",
                borderRadius: "10px",
                background: "#fff",
                color: "#b83232",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "13px",
              }}
            >
              <LogOut size={17} />
              Déconnexion
            </button>
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

