
function Contact() {
  return (
    <div className="page">
      <h1>Contactez-nous</h1>
      <p>
        Vous pouvez nous contacter pour toute
        information ou demande.
      </p>

      <form className="contact-form">
        <input
          type="text"
          placeholder="Votre nom"
        />

        <input
          type="email"
          placeholder="Votre adresse email"
        />

        <textarea
          placeholder="Votre message"
        />

        <button type="submit">
          Envoyer
        </button>
      </form>
    </div>
  );
}

export default Contact;
