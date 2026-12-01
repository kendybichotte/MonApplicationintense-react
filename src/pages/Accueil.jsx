
import { Link } from "react-router-dom";
import "../App.css";

function Accueil() {
  return (
    <div className="home-page">

      <section className="hero">

        <div className="hero-content">
          <span className="hero-label">
            BIENVENUE SUR NOTRE PLATEFORME
          </span>

          <h1>
            Découvrez un espace
            <span> pensé pour vous.</span>
          </h1>

          <p>
            Nous sommes ravis de vous accueillir sur notre
            plateforme. Notre objectif est de vous offrir
            une expérience simple, agréable et accessible.
          </p>

          <div className="hero-buttons">
            <Link to="/apropos" className="btn-primary">
              En savoir plus
            </Link>

            <Link to="/contact" className="btn-secondary">
              Nous contacter
            </Link>
          </div>
        </div>

      </section>

      {/* Section avantages */}
      <section className="features">

        <div className="section-heading">
          <h2>Pourquoi nous choisir ?</h2>
          <p>
            Découvrez les avantages de notre plateforme.
          </p>
        </div>

        <div className="features-container">

          <div className="feature-card">
            <div className="feature-icon">01</div>
            <h3>Navigation simple</h3>
            <p>
              Profitez d'une navigation intuitive
              et facile à utiliser.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">02</div>
            <h3>Informations accessibles</h3>
            <p>
              Retrouvez facilement les informations
              dont vous avez besoin.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">03</div>
            <h3>Expérience agréable</h3>
            <p>
              Bénéficiez d'une expérience utilisateur
              fluide et agréable.
            </p>
          </div>

        </div>

      </section>

      <section className="welcome-bottom">
        <h2>Explorez, découvrez et contactez-nous !</h2>

        <p>
          Parcourez notre site et découvrez tout ce
          que nous avons à vous proposer.
        </p>

        <Link to="/contact" className="btn-primary">
          Commencer maintenant
        </Link>
      </section>

    </div>
  );
}

export default Accueil;
