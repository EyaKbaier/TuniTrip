import { useState } from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');

  
  

  const services = [
    {
      icon: "bi bi-search",
      title: "Recherche Intelligente",
      description: "Trouvez facilement les lieux qui vous correspondent avec notre moteur de recherche avancé"
    },
    {
      icon: "bi bi-map",
      title: "Carte Interactive",
      description: "Explorez visuellement la Tunisie avec notre carte interactive et ses marqueurs"
    },
    {
      icon: "bi bi-star",
      title: "Recommandations",
      description: "Recevez des suggestions personnalisées basées sur vos préférences"
    },
    {
      icon: "bi bi-heart",
      title: "Favoris",
      description: "Sauvegardez vos lieux préférés pour les retrouver facilement"
    },
    {
      icon: "bi bi-images",
      title: "Galerie Multimedia",
      description: "Découvrez les lieux à travers des photos et vidéos authentiques"
    },
    {
      icon: "bi bi-geo-alt",
      title: "Localisation",
      description: "Trouvez votre chemin avec les itinéraires et informations de localisation"
    }
  ];

  const stats = [
    { number: "500+", label: "Lieux touristiques" },
    { number: "24", label: "Villes couvertes" },
    { number: "10K+", label: "Visiteurs mensuels" },
    { number: "4.8", label: "Note moyenne" }
  ];

  return (
    <div className="bg-light min-vh-100">
      {/* Hero Section */}
      <section className="bg-success text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3">About</h1>
              <p className="lead mb-4">A Tunis.</p>
              <p className="mb-4">
                Bienvenue sur TuniTrip, votre guide ultime pour découvrir les trésors cachés de la Tunisie.
              </p>
              <Link to="/search" className="btn btn-light btn-lg">
                <i className="bi bi-compass me-2"></i>
                Commencer l'exploration
              </Link>
            </div>
            <div className="col-lg-6 text-center">
              <img 
                src="https://picsum.photos/500/300?random=10" 
                alt="Tunisie" 
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* À propos de TuniTrip */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="display-5 fw-bold text-success mb-4">A propos de TuniTrip</h2>
              <p className="lead text-muted mb-5">
                TuniTrip est une plateforme innovante dédiée à la découverte des richesses touristiques 
                de la Tunisie. Notre objectif est de rendre accessible à tous la beauté et la diversité 
                de notre pays à travers une expérience numérique unique et immersive.
              </p>
              
              {/* Navigation par onglets */}
              <div className="mb-5">
                <ul className="nav nav-pills justify-content-center" id="aboutTabs" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button
                      className={`nav-link ${activeTab === 'mission' ? 'active' : ''}`}
                      onClick={() => setActiveTab('mission')}
                    >
                      <i className="bi bi-bullseye me-2"></i>
                      Notre Mission
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className={`nav-link ${activeTab === 'vision' ? 'active' : ''}`}
                      onClick={() => setActiveTab('vision')}
                    >
                      <i className="bi bi-eye me-2"></i>
                      Notre Vision
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className={`nav-link ${activeTab === 'values' ? 'active' : ''}`}
                      onClick={() => setActiveTab('values')}
                    >
                      <i className="bi bi-heart me-2"></i>
                      Nos Valeurs
                    </button>
                  </li>
                </ul>
                
                <div className="tab-content mt-4">
                  {activeTab === 'mission' && (
                    <div className="tab-pane fade show active">
                      <div className="row">
                        <div className="col-md-6">
                          <h4 className="text-success mb-3">Notre mission</h4>
                          <p>
                            Transformer l'expérience de découverte touristique en Tunisie en offrant 
                            une plateforme moderne, intuitive et complète qui met en valeur la diversité 
                            culturelle, historique et naturelle de notre pays.
                          </p>
                        </div>
                        <div className="col-md-6">
                          <img 
                            src="https://picsum.photos/300/200?random=11" 
                            alt="Mission" 
                            className="img-fluid rounded"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === 'vision' && (
                    <div className="tab-pane fade show active">
                      <div className="row">
                        <div className="col-md-6">
                          <h4 className="text-success mb-3">Notre vision</h4>
                          <p>
                            Devenir la référence incontournable pour les voyageurs souhaitant découvrir 
                            la Tunisie, en créant une communauté passionnée par le tourisme local 
                            et le partage d'expériences authentiques.
                          </p>
                        </div>
                        <div className="col-md-6">
                          <img 
                            src="https://picsum.photos/300/200?random=12" 
                            alt="Vision" 
                            className="img-fluid rounded"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === 'values' && (
                    <div className="tab-pane fade show active">
                      <div className="row">
                        <div className="col-md-6">
                          <h4 className="text-success mb-3">Nos valeurs</h4>
                          <ul className="list-unstyled">
                            <li className="mb-2">
                              <i className="bi bi-check-circle text-success me-2"></i>
                              Authenticité
                            </li>
                            <li className="mb-2">
                              <i className="bi bi-check-circle text-success me-2"></i>
                              Innovation
                            </li>
                            <li className="mb-2">
                              <i className="bi bi-check-circle text-success me-2"></i>
                              Accessibilité
                            </li>
                            <li className="mb-2">
                              <i className="bi bi-check-circle text-success me-2"></i>
                              Partage
                            </li>
                          </ul>
                        </div>
                        <div className="col-md-6">
                          <img 
                            src="https://picsum.photos/300/200?random=13" 
                            alt="Valeurs" 
                            className="img-fluid rounded"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ce que nous offrons */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-success mb-3">Ce que nous offrons</h2>
            <p className="lead text-muted">
              Découvrez toutes les fonctionnalités qui font de TuniTrip votre compagnon idéal pour explorer la Tunisie
            </p>
          </div>
          
          <div className="row g-4">
            {services.map((service, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card border-0 shadow-sm h-100 hover-lift">
                  <div className="card-body text-center p-4">
                    <div className="text-success mb-3">
                      <i className={`${service.icon} fs-1`}></i>
                    </div>
                    <h5 className="card-title fw-bold mb-3">{service.title}</h5>
                    <p className="card-text text-muted">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
  

      {/* Statistiques */}
      <section className="py-5 bg-success text-white">
        <div className="container">
          <div className="row text-center">
            {stats.map((stat, index) => (
              <div key={index} className="col-lg-3 col-md-6 mb-4">
                <div className="h1 fw-bold display-4">{stat.number}</div>
                <div className="h5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - The Best holidays */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="display-4 fw-bold text-success mb-4">The Best holidays</h2>
              <p className="lead mb-4">
                Préparez vos plus belles vacances en Tunisie avec TuniTrip. 
                Découvrez des expériences uniques et créez des souvenirs inoubliables.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/search" className="btn btn-success btn-lg">
                  <i className="bi bi-search me-2"></i>
                  Explorer les lieux
                </Link>
                <Link to="/map" className="btn btn-outline-success btn-lg">
                  <i className="bi bi-map me-2"></i>
                  Voir la carte
                </Link>
                <Link to="/contact" className="btn btn-outline-success btn-lg">
                  <i className="bi bi-envelope me-2"></i>
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;