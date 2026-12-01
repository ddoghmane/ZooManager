import { Link } from "react-router-dom";
import "../../styles/visiteurs/visiteurs.css";
import "../../styles/visiteurs/accueil.css";

export default function AccueilVisiteurs() {
  return (
    <div className="visiteurs">

      {/* HERO */}
      <section className="visiteurs-hero">
        <div className="visiteurs-hero-content">
          <span className="visiteurs-hero-label">
            ZOOMANAGER · À LA RENCONTRE DU VIVANT
          </span>

          <h1>
            La nature est un monde à <em>découvrir.</em>
          </h1>

          <p className="visiteurs-hero-text">
            Derrière chaque regard animal, chaque arbre et chaque paysage
            se cache une histoire extraordinaire. Prenons le temps de
            découvrir la beauté et la richesse du vivant.
          </p>

          <div className="visiteurs-hero-actions">
            <Link to="/visiteurs/especes" className="visiteurs-button">
              Découvrir les espèces →
            </Link>

            <Link
              to="/visiteurs/biodiversite"
              className="visiteurs-button visiteurs-button-outline"
            >
              Explorer la biodiversité
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="visiteurs-intro visiteurs-container">
        <div className="visiteurs-intro-symbol">✳</div>

        <span className="visiteurs-eyebrow">
          Notre invitation
        </span>

        <h2 className="visiteurs-title">
          Le vivant est une richesse que nous partageons tous.
        </h2>

        <p className="visiteurs-description">
          La nature ne se résume pas à ce que nous voyons.
          Elle est faite de relations, d'équilibres, de diversité
          et de merveilles parfois invisibles. Chaque espèce
          possède sa place et son histoire dans le grand ensemble
          du vivant.
        </p>
      </section>

      {/* ESPACES DE DÉCOUVERTE */}
      <section className="visiteurs-univers">
        <div className="visiteurs-container">

          <div className="visiteurs-univers-heading">
            <span className="visiteurs-eyebrow">
              Partir à la découverte
            </span>

            <h2 className="visiteurs-title">
              Explorez les merveilles du vivant
            </h2>

            <p className="visiteurs-description">
              Des animaux fascinants aux grands équilibres naturels,
              chaque découverte nous rapproche de la nature.
            </p>
          </div>

          <div className="visiteurs-univers-grid">

            <Link
              to="/visiteurs/especes"
              className="visiteurs-univers-card"
            >
              <img
                src="https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=85"
                alt="Lion dans son environnement naturel"
              />
              <div className="visiteurs-univers-card-content">
                <h3>Les animaux</h3>
                <p>
                  Rencontrez des espèces extraordinaires et découvrez
                  leurs modes de vie.
                </p>
              </div>
            </Link>

            <Link
              to="/visiteurs/biodiversite"
              className="visiteurs-univers-card"
            >
              <img
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85"
                alt="Forêt naturelle"
              />
              <div className="visiteurs-univers-card-content">
                <h3>La biodiversité</h3>
                <p>
                  Explorez les écosystèmes et les liens qui unissent
                  toutes les formes de vie.
                </p>
              </div>
            </Link>

            <Link
              to="/visiteurs/protection"
              className="visiteurs-univers-card"
            >
              <img
                src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85"
                alt="Animaux sauvages dans la nature"
              />
              <div className="visiteurs-univers-card-content">
                <h3>Protéger la nature</h3>
                <p>
                  Comprenez les défis de la conservation et
                  l'importance de préserver le vivant.
                </p>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* PHILOSOPHIE */}
      <section className="visiteurs-philosophie">
        <div className="visiteurs-philosophie-image" />

        <div className="visiteurs-philosophie-content">
          <span className="visiteurs-eyebrow">
            Une responsabilité partagée
          </span>

          <h2>
            Nous ne sommes pas les maîtres de la nature,
            mais une partie de son histoire.
          </h2>

          <p>
            L'être humain possède une capacité particulière :
            comprendre, transmettre et agir. Cette capacité
            nous donne aussi une responsabilité envers les
            autres êtres vivants et les générations futures.
          </p>

          <Link
            to="/visiteurs/protection"
            className="visiteurs-button"
          >
            Comprendre et agir →
          </Link>
        </div>
      </section>

      {/* ANECDOTES ET QUIZ */}
      <section className="visiteurs-cta">
        <span className="visiteurs-eyebrow">
          Apprendre autrement
        </span>

        <h2>
          La curiosité est le début de la connaissance.
        </h2>

        <p>
          Des anecdotes surprenantes et des quiz pour apprendre
          tout en s'émerveillant devant la nature.
        </p>

        <Link
          to="/visiteurs/quiz"
          className="visiteurs-button"
        >
          Tester mes connaissances →
        </Link>
      </section>

    </div>
  );
}
