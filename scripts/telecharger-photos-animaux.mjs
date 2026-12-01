
import fs from "node:fs/promises";
import path from "node:path";

const animaux = [
  { id: 27, nom: "Atlas", espece: "Crocodile du Nil", scientifique: "Crocodylus niloticus" },
  { id: 28, nom: "Nilo", espece: "Crocodile du Nil", scientifique: "Crocodylus niloticus" },
  { id: 7, nom: "Dumbo", espece: "Éléphant de savane d’Afrique", scientifique: "Loxodonta africana" },
  { id: 26, nom: "Coral", espece: "Flamant rose", scientifique: "Phoenicopterus roseus" },
  { id: 25, nom: "Rose", espece: "Flamant rose", scientifique: "Phoenicopterus roseus" },
  { id: 5, nom: "Kibo", espece: "Girafe", scientifique: "Giraffa camelopardalis" },
  { id: 6, nom: "Zara", espece: "Girafe", scientifique: "Giraffa camelopardalis" },
  { id: 14, nom: "Asha", espece: "Gorille de l’Ouest", scientifique: "Gorilla gorilla" },
  { id: 13, nom: "Koba", espece: "Gorille de l’Ouest", scientifique: "Gorilla gorilla" },
  { id: 3, nom: "Nala", espece: "Lion", scientifique: "Panthera leo" },
  { id: 1, nom: "Simba", espece: "Lion", scientifique: "Panthera leo" },
  { id: 16, nom: "Luna", espece: "Loup gris", scientifique: "Canis lupus" },
  { id: 15, nom: "Neo", espece: "Loup gris", scientifique: "Canis lupus" },
  { id: 24, nom: "Alba", espece: "Manchot royal", scientifique: "Aptenodytes patagonicus" },
  { id: 23, nom: "Pico", espece: "Manchot royal", scientifique: "Aptenodytes patagonicus" },
  { id: 19, nom: "Borneo", espece: "Orang-outan de Bornéo", scientifique: "Pongo pygmaeus" },
  { id: 20, nom: "Maya", espece: "Orang-outan de Bornéo", scientifique: "Pongo pygmaeus" },
  { id: 11, nom: "Miko", espece: "Panda roux", scientifique: "Ailurus fulgens" },
  { id: 12, nom: "Suki", espece: "Panda roux", scientifique: "Ailurus fulgens" },
  { id: 17, nom: "Bako", espece: "Rhinocéros blanc", scientifique: "Ceratotherium simum" },
  { id: 18, nom: "Naya", espece: "Rhinocéros blanc", scientifique: "Ceratotherium simum" },
  { id: 22, nom: "Kesi", espece: "Suricate", scientifique: "Suricata suricatta" },
  { id: 21, nom: "Zuri", espece: "Suricate", scientifique: "Suricata suricatta" },
  { id: 9, nom: "Raja", espece: "Tigre", scientifique: "Panthera tigris" },
  { id: 10, nom: "Tara", espece: "Tigre", scientifique: "Panthera tigris" },
  { id: 8, nom: "Bella", espece: "Zèbre des plaines", scientifique: "Equus quagga" },
];

const dossier = path.resolve("frontend/public/images/animaux");
const manifestPath = path.join(dossier, "credits-photos.json");
const api = "https://commons.wikimedia.org/w/api.php";
const imagesUtilisees = new Set();
const credits = [];
const echecs = [];

function nomFichier(animal) {
  return `${animal.id}-${animal.nom.toLowerCase()}.jpg`;
}

async function rechercherImages(animal) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `filetype:bitmap "${animal.scientifique}"`,
    gsrnamespace: "6",
    gsrlimit: "30",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "1400",
    iiextmetadatalanguage: "fr",
    format: "json",
    origin: "*",
  });

  const reponse = await fetch(`${api}?${params}`, {
    headers: {
      "User-Agent": "ZooManager/1.0 (educational zoo visitor project)",
    },
  });

  if (!reponse.ok) {
    throw new Error(`Erreur Wikimedia HTTP ${reponse.status}`);
  }

  const donnees = await reponse.json();
  const pages = Object.values(donnees.query?.pages ?? {});

  return pages
    .map((page) => ({
      titre: page.title,
      info: page.imageinfo?.[0],
    }))
    .filter(({ info }) =>
      info &&
      info.width >= 700 &&
      info.height >= 400 &&
      ["image/jpeg", "image/png"].includes(info.mime) &&
      info.url &&
      !imagesUtilisees.has(info.url)
    )
    .sort((a, b) =>
      (b.info.width * b.info.height) - (a.info.width * a.info.height)
    );
}

function extraireValeur(metadata, cle) {
  return metadata?.[cle]?.value ?? "Non renseigné";
}

async function telecharger(animal) {
  const candidats = await rechercherImages(animal);

  for (const candidat of candidats) {
    const info = candidat.info;
    const url = info.thumburl || info.url;

    try {
      console.log(`  Vérification : ${candidat.titre}`);

      const reponse = await fetch(url, {
        headers: {
          "User-Agent": "ZooManager/1.0 (educational zoo visitor project)",
        },
      });

      if (!reponse.ok) continue;

      const contenu = Buffer.from(await reponse.arrayBuffer());

      if (contenu.length < 10000) continue;

      const fichier = nomFichier(animal);
      await fs.writeFile(path.join(dossier, fichier), contenu);
      imagesUtilisees.add(info.url);

      const metadata = info.extmetadata ?? {};

      return {
        id_animal: animal.id,
        animal: animal.nom,
        espece: animal.espece,
        fichier,
        titre: candidat.titre,
        source: info.descriptionurl,
        auteur: extraireValeur(metadata, "Artist"),
        licence: extraireValeur(metadata, "LicenseShortName"),
        lien_licence: extraireValeur(metadata, "LicenseUrl"),
      };
    } catch (erreur) {
      console.log(`  Image ignorée : ${erreur.message}`);
    }
  }

  return null;
}

async function main() {
  await fs.mkdir(dossier, { recursive: true });

  console.log("Téléchargement des photos pour les 26 animaux...");
  console.log("Source : Wikimedia Commons\n");

  for (const animal of animaux) {
    console.log(`\n${animal.nom} — ${animal.espece}`);

    try {
      const resultat = await telecharger(animal);

      if (resultat) {
        credits.push(resultat);
        console.log(`  ✓ Photo enregistrée : ${resultat.fichier}`);
      } else {
        echecs.push(animal);
        console.log("  ✗ Aucune image distincte et convenable trouvée.");
      }
    } catch (erreur) {
      echecs.push(animal);
      console.log(`  ✗ Erreur : ${erreur.message}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  await fs.writeFile(
    manifestPath,
    JSON.stringify(
      {
        source: "Wikimedia Commons",
        date_telechargement: new Date().toISOString(),
        nombre_animaux: animaux.length,
        nombre_photos: credits.length,
        credits,
        animaux_sans_photo: echecs,
      },
      null,
      2
    ),
    "utf8"
  );

  console.log("\n========== BILAN ==========");
  console.log(`Animaux : ${animaux.length}`);
  console.log(`Photos téléchargées : ${credits.length}`);
  console.log(`Photos manquantes : ${echecs.length}`);
  console.log(`Crédits : ${manifestPath}`);

  if (echecs.length) {
    console.log("\nAnimaux sans photo :");
    for (const animal of echecs) {
      console.log(`- ${animal.nom} (${animal.espece})`);
    }
  }
}

main().catch((erreur) => {
  console.error("Erreur générale :", erreur);
  process.exitCode = 1;
});

