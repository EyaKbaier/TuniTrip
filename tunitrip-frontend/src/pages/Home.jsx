import { useState } from 'react';
import { Link } from 'react-router-dom';
import PlaceCard from '../components/PlaceCard';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const featuredPlaces = [
    {
      id: 1,
      name: "Amphithéâtre d'El Jem",
      location: "jem",
      category: "Historique",
      rating: 4.8,
      image: "q.jpg",
      description: "L'un des plus grands amphithéâtres romains au monde, classé au patrimoine de l'UNESCO.",
      
    },
    {
      id: 2,
      name: "Village de Sidi Bou Said",
      location: "Tunis",
      category: "Culturel",
      rating: 4.7,
      image: "u.jpg",
      description: "Village emblématique aux maisons blanches et bleues surplombant la Méditerranée.",
      
    },
    {
      id: 3,
      name: "Désert de Tataouine",
      location: "Tataouine",
      category: "Nature",
      rating: 4.9,
      image: "a.jpg",
      description: "Paysages désertiques uniques et villages troglodytes traditionnels.",
      
    }
  ];

  const categories = [
    { name: "Plages", icon: "🏖️", count: 45 },
    { name: "Historique", icon: "🏛️", count: 32 },
    { name: "Nature", icon: "🌲", count: 28 },
    { name: "Culturel", icon: "🎭", count: 23 },
    { name: "Gastronomie", icon: "🍽️", count: 18 }
  ];

  return (
    <div className="pt-5">
      {/* Hero Section */}
      <section className="bg-success text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Découvrez la Tunisie comme jamais auparavant
              </h1>
              <p className="lead mb-4">
                Explorez les trésors cachés et les joyaux culturels de la Tunisie. 
                Des plages méditerranéennes aux sites historiques millénaires.
              </p>
              <div className="bg-light rounded p-4 text-dark">
                <h5 className="mb-3">Où souhaitez-vous aller ?</h5>
                <div className="row g-2">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="🔍 Rechercher un lieu..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="col-md-4">
                    <select 
                      className="form-select"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                      <option value="">Toutes catégories</option>
                      <option value="plage">Plages</option>
                      <option value="historique">Historique</option>
                      <option value="nature">Nature</option>
                      <option value="culturel">Culturel</option>
                    </select>
                  </div>
                  <div className="col-md-2">
                    <Link 
                      to="/search" 
                      className="btn btn-success w-100"
                    >
                      Explorer
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="position-relative">
                <img 
                  src="j.jpg" 
                  alt="Tunisie" 
                  className="img-fluid rounded shadow"
                />
                <div className="position-absolute bottom-0 start-0 m-3">
                  <span className="badge bg-light text-dark fs-6">
                    🇹🇳 Tunisie - Terre d'accueil et d'histoire
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center h1 fw-bold mb-5">Explorez par catégorie</h2>
          <div className="row g-4">
            {categories.map((category, index) => (
              <div key={index} className="col-md-2 col-6">
                <div className="card border-0 text-center h-100 hover-shadow">
                  <div className="card-body">
                    <div className="display-4 mb-3">{category.icon}</div>
                    <h6 className="card-title fw-bold">{category.name}</h6>
                    <small className="text-muted">{category.count} lieux</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Places */}
      <section className="py-5">
        <div className="container">
          <div className="row mb-4">
            <div className="col">
              <h2 className="h1 fw-bold text-center mb-3">Lieux en vedette</h2>
              <p className="text-center text-muted lead">
                Découvrez les sites les plus populaires de Tunisie
              </p>
            </div>
          </div>

          <div className="row">
            {featuredPlaces.map(place => (
              <div key={place.id} className="col-lg-4 col-md-6 mb-4">
                <PlaceCard place={place} />
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/search" className="btn btn-outline-success btn-lg">
              Voir tous les lieux
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 bg-success text-white">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <div className="h2 fw-bold">500+</div>
              <div>Lieux touristiques</div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="h2 fw-bold">24</div>
              <div>Villes couvertes</div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="h2 fw-bold">10K+</div>
              <div>Visiteurs mensuels</div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="h2 fw-bold">4.8</div>
              <div>Note moyenne</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;