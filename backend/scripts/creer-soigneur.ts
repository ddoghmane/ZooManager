
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";

import database from "../src/config/database";
import {
  creerUtilisateur,
  trouverUtilisateurParEmail,
} from "../src/services/utilisateur.service";

function demander(question: string): Promise<string> {
  const rl = createInterface({ input: stdin, output: stdout });

  return new Promise((resolve) => {
    rl.question(question, (reponse) => {
      rl.close();
      resolve(reponse.trim());
    });
  });
}

function demanderMotDePasse(question: string): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!stdin.isTTY || !stdin.setRawMode) {
      reject(new Error("Ce script doit être lancé dans un terminal interactif."));
      return;
    }

    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    let motDePasse = "";

    const traiterTouche = (touche: string) => {
      if (touche === "\u0003") {
        terminer();
        reject(new Error("Opération annulée."));
        return;
      }

      if (touche === "\r" || touche === "\n") {
        terminer();
        stdout.write("\n");
        resolve(motDePasse);
        return;
      }

      if (touche === "\u007f" || touche === "\b") {
        motDePasse = motDePasse.slice(0, -1);
        stdout.write("\b \b");
        return;
      }

      if (touche >= " ") {
        motDePasse += touche;
        stdout.write("*");
      }
    };

    function terminer() {
      stdin.removeListener("data", traiterTouche);
      stdin.setRawMode(false);
      stdin.pause();
    }

    stdin.on("data", traiterTouche);
  });
}

async function creerSoigneur(): Promise<void> {
  try {
    console.log("\n--- Création d'un compte soigneur ZooManager ---\n");

    const nom = await demander("Nom : ");
    const email = (await demander("Adresse e-mail : ")).toLowerCase();

    if (!nom || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      console.log("Nom ou adresse e-mail invalide.");
      return;
    }

    if (await trouverUtilisateurParEmail(email)) {
      console.log("Cette adresse e-mail est déjà utilisée.");
      return;
    }

    const motDePasse = await demanderMotDePasse("Mot de passe : ");
    const confirmation = await demanderMotDePasse("Confirmer le mot de passe : ");

    if (motDePasse.length < 12) {
      console.log("Le mot de passe doit contenir au moins 12 caractères.");
      return;
    }

    if (motDePasse !== confirmation) {
      console.log("Les mots de passe ne correspondent pas.");
      return;
    }

    const id = await creerUtilisateur({
      nom,
      email,
      mot_de_passe: motDePasse,
      role: "soigneur",
    });

    console.log(`\nCompte soigneur créé avec succès ! Identifiant : ${id}`);
  } catch (erreur) {
    console.error("\nErreur :", erreur);
  } finally {
    await database.end();
  }
}

void creerSoigneur();

