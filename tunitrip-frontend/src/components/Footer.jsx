const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-compass me-2 text-success"></i>
              TuniTrip
            </h5>
            <p className="text-muted">
              Votre guide ultime pour découvrir les trésors touristiques de la Tunisie. 
              Explorez, découvrez, vivez l'expérience tunisienne.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-muted"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-muted"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-muted"><i className="bi bi-youtube"></i></a>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-4 mb-4">
            <h6 className="fw-bold">Explorer</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Lieux populaires</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Catégories</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Villes</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Itinéraires</a></li>
            </ul>
          </div>
          
          <div className="col-lg-2 col-md-4 mb-4">
            <h6 className="fw-bold">À propos</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Notre mission</a></li>
              <li><a href="#" className="text-muted text-decoration-none">L'équipe</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Blog</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Carrières</a></li>
            </ul>
          </div>
          
          <div className="col-lg-2 col-md-4 mb-4">
            <h6 className="fw-bold">Support</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Aide</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Contact</a></li>
              <li><a href="#" className="text-muted text-decoration-none">FAQ</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Conditions</a></li>
            </ul>
          </div>
          
          <div className="col-lg-2 mb-4">
            <h6 className="fw-bold">Contact</h6>
            <ul className="list-unstyled text-muted">
              <li><i className="bi bi-envelope me-2"></i>contact@tunitrip.tn</li>
              <li><i className="bi bi-telephone me-2"></i>+216 70 000 000</li>
              <li><i className="bi bi-geo-alt me-2"></i>Tunis, Tunisie</li>
            </ul>
          </div>
        </div>
        
        <hr className="my-4" />
        
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted mb-0">
              &copy; 2024 TuniTrip. Tous droits réservés.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="text-muted mb-0">
              Fait avec <i className="bi bi-heart-fill text-danger"></i> en Tunisie
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;