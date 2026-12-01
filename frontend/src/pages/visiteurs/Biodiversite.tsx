import { Link } from "react-router-dom";
import "../../styles/visiteurs/visiteurs.css";

export default function Biodiversite() {
  return (
    <main className="visiteurs biodiversite-page">
      <section className="biodiversite-hero">
        <div className="biodiversite-hero-content">
          <span className="visiteurs-eyebrow">
            COMPRENDRE LE MONDE VIVANT
          </span>

          <h1>
            Dans la nature,
            <em> tout est lié.</em>
          </h1>

          <p>
            Une forêt, un oiseau, un insecte, une graine…
            Chaque être vivant participe à une histoire plus
            grande que lui. Découvrons ensemble les liens
            invisibles qui font vivre les écosystèmes.
          </p>

          <a href="#ecosysteme" className="visiteurs-button">
            Explorer les écosystèmes ↓
          </a>
        </div>
      </section>

      <section id="ecosysteme" className="biodiversite-intro">
        <span className="visiteurs-eyebrow">
          LE GRAND ÉQUILIBRE DU VIVANT
        </span>

        <h2 className="visiteurs-title">
          La nature fonctionne comme un immense réseau.
        </h2>

        <p className="visiteurs-description">
          Les plantes produisent de la matière vivante grâce à
          la lumière. Les herbivores se nourrissent de végétaux.
          Les carnivores trouvent leur nourriture parmi les
          autres animaux. Les champignons et les organismes du
          sol participent à la décomposition et au recyclage
          des éléments nutritifs.
        </p>

        <p className="visiteurs-description">
          Quand une espèce disparaît ou qu'un milieu est
          profondément transformé, les conséquences peuvent
          se répercuter sur de nombreuses autres formes de vie.
        </p>
      </section>

      <section className="biodiversite-dodo">
        <div className="biodiversite-dodo-image">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Dodo_%28Raphus_cucullatus%29.jpg/800px-Dodo_%28Raphus_cucullatus%29.jpg"
            alt="Représentation historique d'un dodo"
          />
          <span>Le dodo — Raphus cucullatus</span>
        </div>

        <div className="biodiversite-dodo-content">
          <span className="visiteurs-eyebrow">
            UNE HISTOIRE QUI NOUS ALERTE
          </span>

          <h2>
            Le dodo : quand un monde disparaît avec une espèce.
          </h2>

          <p>
            Le dodo était un grand oiseau incapable de voler,
            qui vivait uniquement sur l'île Maurice, dans
            l'océan Indien. Pendant des milliers d'années,
            il avait évolué dans un environnement insulaire
            où les grands prédateurs terrestres étaient rares.
          </p>

          <p>
            À partir de l'arrivée des Européens et de
            l'installation humaine sur l'île, son monde
            changea profondément. La chasse, la transformation
            des forêts et l'arrivée d'animaux comme les rats,
            les cochons et les chiens fragilisèrent ses
            populations et exposèrent notamment ses œufs
            et ses nids.
          </p>

          <p>
            En moins d'un siècle, cet oiseau emblématique
            disparut. Sa disparition nous rappelle qu'une
            espèce peut être vulnérable lorsque son
            environnement est bouleversé.
          </p>

          <div className="biodiversite-fact">
            <strong>À retenir</strong>
            <span>
              La dernière observation fiable du dodo remonte
              à 1662, même si certaines sources évoquent
              une possible survie jusqu'aux alentours de 1680.
            </span>
          </div>
        </div>
      </section>

      <section className="biodiversite-liens">
        <div className="biodiversite-section-heading">
          <span className="visiteurs-eyebrow">LES LIENS DU VIVANT</span>

          <h2 className="visiteurs-title">
            Une espèce ne vit jamais complètement seule.
          </h2>

          <p className="visiteurs-description">
            Dans un écosystème, chaque organisme interagit
            avec son environnement et avec d'autres êtres vivants.
          </p>
        </div>

        <div className="biodiversite-liens-grid">
          <article>
            <div className="biodiversite-lien-icon">🌳</div>
            <h3>Les végétaux</h3>
            <p>
              Ils captent l'énergie lumineuse, produisent
              de la matière organique et offrent nourriture
              et abri à de nombreuses espèces.
            </p>
          </article>

          <article>
            <div className="biodiversite-lien-icon">🐝</div>
            <h3>Les pollinisateurs</h3>
            <p>
              Abeilles, papillons et autres animaux
              contribuent à la reproduction de nombreuses
              plantes en transportant le pollen.
            </p>
          </article>

          <article>
            <div className="biodiversite-lien-icon">🦊</div>
            <h3>Les animaux</h3>
            <p>
              Ils participent aux chaînes alimentaires,
              dispersent parfois des graines et influencent
              les populations d'autres organismes.
            </p>
          </article>

          <article>
            <div className="biodiversite-lien-icon">🍄</div>
            <h3>Les décomposeurs</h3>
            <p>
              Champignons, bactéries et petits organismes
              du sol transforment la matière morte et
              contribuent au recyclage des nutriments.
            </p>
          </article>
        </div>
      </section>

      <section className="biodiversite-consequences">
        <div>
          <span className="visiteurs-eyebrow">
            UNE LEÇON POUR AUJOURD'HUI
          </span>

          <h2>
            La disparition d'une espèce ne s'arrête pas
            toujours à cette espèce.
          </h2>

          <p>
            À l'île Maurice, les recherches montrent que
            plusieurs siècles d'extinctions ont aussi
            fragilisé les relations entre les plantes
            et les animaux capables de disperser leurs graines.
          </p>

          <p>
            Cela illustre une réalité essentielle :
            préserver la biodiversité, ce n'est pas seulement
            protéger des animaux isolés. C'est aussi préserver
            les relations qui permettent aux écosystèmes
            de continuer à fonctionner.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=85"
          alt="Forêt dense et végétation naturelle"
        />
      </section>

      <section className="biodiversite-reflexion">
        <span className="visiteurs-eyebrow">
          S'ÉMERVEILLER ET RÉFLÉCHIR
        </span>

        <h2>
          Observer la nature, c'est aussi s'interroger
          sur la beauté du vivant.
        </h2>

        <p>
          La science étudie les mécanismes du vivant :
          les interactions, les équilibres écologiques,
          l'évolution et les lois qui régissent la matière.
          Elle nous aide à comprendre comment la nature
          fonctionne.
        </p>

        <p>
          Pour beaucoup, cette complexité, cette harmonie
          et cette diversité invitent également à une
          réflexion philosophique ou spirituelle sur
          le sens de l'existence et sur le Créateur.
          Cette réflexion relève de la conviction personnelle
          et de la foi ; elle ne doit pas être présentée
          comme une conclusion scientifique.
        </p>

        <p className="biodiversite-citation">
          « Chaque forme de vie mérite notre attention,
          notre respect et notre protection. »
        </p>
      </section>

      <section className="biodiversite-cta">
        <h2>Le vivant a besoin de notre attention.</h2>

        <p>
          Apprenons à mieux connaître les espèces qui nous
          entourent et découvrons comment contribuer à leur
          protection.
        </p>

        <Link to="/visiteurs/protection" className="visiteurs-button">
          Découvrir comment protéger la nature →
        </Link>
      </section>
    </main>
  );
}
