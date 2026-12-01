
import { Link } from "react-router-dom";
import "../App.css";

function Apropos() {
  return (
    <div className="about-page">

      
      <section className="about-hero">
        <span>QUI SOMMES-NOUS ?</span>

        <h1>À propos de nous</h1>

        <p>
          Apprenez à mieux nous connaître et découvrez
          ce qui nous motive chaque jour.
        </p>
      </section>

    
      <section className="about-intro">

        <div className="about-text">
          <span className="about-label">NOTRE PRÉSENTATION</span>

          <h2>Bienvenue dans notre univers</h2>

          <p>
            Nous sommes une plateforme dédiée à offrir
            une expérience simple, moderne et accessible
            à tous nos visiteurs.
          </p>

          <p>
            Notre objectif est de faciliter l'accès
            à l'information, de proposer des solutions
            adaptées aux besoins de chacun et de créer
            un environnement où chaque utilisateur
            peut trouver ce qu'il recherche.
          </p>

          <p>
            Nous croyons que la qualité, l'innovation
            et la satisfaction des utilisateurs sont
            essentielles pour construire une relation
            durable et de confiance.
          </p>
        </div>

        <div className="about-image">
          <div className="image-content">
            <h3>Ensemble, construisons l'avenir.</h3>
            <p>
              L'engagement, l'innovation et l'excellence
              au cœur de notre démarche.
            </p>
          </div>
        </div>

      </section>

    
      <section className="mission-section">

        <div className="section-heading">
          <span>NOTRE ENGAGEMENT</span>
          <h2>Notre mission et notre vision</h2>
          <p>
            Les principes qui guident nos actions
            et orientent notre développement.
          </p>
        </div>

        <div className="mission-container">

          <div className="mission-card">
            <div className="mission-number">01</div>

            <h3>Notre mission</h3>

            <p>
              Mettre à disposition une plateforme
              accessible et conviviale qui répond
              efficacement aux attentes de nos
              utilisateurs.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-number">02</div>

            <h3>Notre vision</h3>

            <p>
              Construire un espace numérique moderne,
              reconnu pour la qualité de ses services,
              son innovation et son engagement envers
              les utilisateurs.
            </p>
          </div>

        </div>

      </section>

     
      <section className="values-section">

        <div className="section-heading">
          <span>CE QUI NOUS DÉFINIT</span>
          <h2>Nos valeurs fondamentales</h2>
          <p>
            Des valeurs qui inspirent chacune
            de nos actions.
          </p>
        </div>

        <div className="values-container">

          <div className="value-card">
            <h3>Excellence</h3>
            <p>
              Nous recherchons constamment
              la qualité dans tout ce que nous faisons.
            </p>
          </div>

          <div className="value-card">
            <h3>Innovation</h3>
            <p>
              Nous encourageons les nouvelles idées
              et les solutions créatives.
            </p>
          </div>

          <div className="value-card">
            <h3>Engagement</h3>
            <p>
              Nous sommes déterminés à répondre
              aux besoins de nos utilisateurs.
            </p>
          </div>

        </div>

      </section>

    
      <section className="about-contact">
        <h2>Envie d'en savoir davantage ?</h2>

        <p>
          Nous serions ravis d'échanger avec vous.
          N'hésitez pas à nous contacter.
        </p>

        <Link to="/contact" className="about-button">
          Contactez-nous
        </Link>
      </section>

    </div>
  );
}

export default Apropos;
