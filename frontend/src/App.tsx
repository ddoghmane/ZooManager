

import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import { AuthProvider, useAuth } from "./contexts/AuthContext";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";

import Connexion from "./pages/auth/Connexion";

import AccueilVisiteurs from "./pages/visiteurs/AccueilVisiteurs";
import DecouverteEspeces from "./pages/visiteurs/DecouverteEspeces";
import FichePedagogique from "./pages/visiteurs/FichePedagogique";
import Biodiversite from "./pages/visiteurs/Biodiversite";

function RouteProtegee() {
  const { utilisateur, chargement } = useAuth();

  if (chargement) {
    return <div>Chargement...</div>;
  }

  if (!utilisateur) {
    return <Navigate to="/connexion" replace />;
  }

  return <Outlet />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Connexion */}
          <Route path="/connexion" element={<Connexion />} />

          {/* Espace professionnel protégé */}
          <Route element={<RouteProtegee />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/gestion/:module" element={<ModulePage />} />
            </Route>
          </Route>

          {/* Espace visiteurs public */}
          <Route
            path="/visiteurs"
            element={<AccueilVisiteurs />}
          />

          <Route
            path="/visiteurs/especes"
            element={<DecouverteEspeces />}
          />

          <Route
            path="/visiteurs/especes/:id"
            element={<FichePedagogique />}
          />

          {/* Page Biodiversité */}
          <Route
            path="/visiteurs/biodiversite"
            element={<Biodiversite />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

