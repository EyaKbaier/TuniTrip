import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold text-success">
          <i className="bi bi-compass me-2"></i>
          TuniTrip
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active fw-bold' : ''}`}>
                <i className="bi bi-house me-1"></i>
                Accueil
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/search" className="nav-link">
                <i className="bi bi-search me-1"></i>
                Explorer
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/map" className="nav-link">
                		<i class="bi bi-geo-alt-fill"></i>
                Carte
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link">
                <i className="bi bi-info-circle me-1"></i>
                À propos
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link">
                <i className="bi bi-telephone me-1"></i>
                Contact
              </Link>
            </li>
          </ul>
          
          <div className="navbar-nav">
            <Link to="/login" className="btn btn-outline-success me-2">
              Connexion
            </Link>
            <Link to="/register" className="btn btn-success">
              Inscription
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;