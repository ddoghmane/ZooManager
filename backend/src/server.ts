import express from "express";
import cors from "cors";

import database from "./config/database";
import authRoutes from "./routes/auth.routes";
import comportementRoutes from "./routes/comportement.routes";
import especeRoutes from "./routes/espece.routes";
import especePublicRoutes from "./routes/espece-public.routes";
import observationComportementRoutes from "./routes/observation-comportement.routes";
import animalRoutes from "./routes/animal.routes";
import facteurEnvironnementalRoutes from "./routes/facteur-environnemental.routes";
import mesureEnvironnementaleRoutes from "./routes/mesure-environnementale.routes";
import affectationHabitatRoutes from "./routes/affectation-habitat.routes";
import habitatRoutes from "./routes/habitat.routes";

const app = express();
const PORT = 3000;

// ==========================================
// CONFIGURATION GENERALE
// ==========================================

app.use(cors());
app.use(express.json());

// ==========================================
// ROUTE PRINCIPALE
// ==========================================

app.get("/", (_req, res) => {
  res.json({
    message: "Bienvenue sur l'API ZooManager",
    status: "running",
  });
});

// ==========================================
// VERIFICATION CONNEXION BASE DE DONNEES
// ==========================================

app.get("/api/health/database", async (_req, res) => {
  try {
    const [rows] = await database.query(
      "SELECT DATABASE() AS database_name, VERSION() AS mysql_version"
    );

    res.json({
      status: "connected",
      database: rows,
    });
  } catch (error) {
    console.error("Erreur MySQL :", error);

    res.status(503).json({
      status: "disconnected",
      message: "La base de données est inaccessible",
    });
  }
});

// ==========================================
// ROUTES PROFESSIONNELLES - PERSONNEL DU ZOO
// ==========================================

app.use("/api/comportements", comportementRoutes);
app.use("/api/especes", especeRoutes);
app.use("/api/observations", observationComportementRoutes);
app.use("/api/animaux", animalRoutes);
app.use("/api/facteurs", facteurEnvironnementalRoutes);
app.use("/api/mesures", mesureEnvironnementaleRoutes);
app.use("/api/affectations", affectationHabitatRoutes);
app.use("/api/habitats", habitatRoutes);
// ==========================================
// ROUTES AUTHENTIFICATION
// ==========================================

app.use("/api/auth", authRoutes);
// ==========================================
// ROUTES PUBLIQUES - GUIDE PEDAGOGIQUE VISITEURS
// ==========================================

app.use("/api/public", especePublicRoutes);

// ==========================================
// DEMARRAGE DU SERVEUR
// ==========================================

app.listen(PORT, () => {
  console.log(`ZooManager API démarrée sur http://localhost:${PORT}`);
});

