import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Données simulées des résultats de recherche
  const allPlaces = [
    
    {
      id: 2,
      name: "Sidi Bou Saïd",
      location: "Tunis, Tunisia",
      category: "Culturel",
      rating: 4.8,
      image: "u.jpg",
      description: "Village emblématique aux maisons blanches et bleues.",
      reviews: 245
    },
    {
      id: 3,
      name: "Amphithéâtre d'El Jem",
      location: "El Jem, Tunisia",
      category: "Historique",
      rating: 4.9,
      image: "m.jpg",
      description: "L'un des plus grands amphithéâtres romains au monde.",
      price: "10 TND",
      reviews: 189
    },
    {
      id: 4,
      name: "Djerba",
      location: "Île de Djerba, Tunisia",
      category: "Plage",
      rating: 4.7,
      image: "e.jpg",
      description: "Île paradisiaque aux plages de sable fin et aux maisons blanches.",
      price: "Gratuit",
      reviews: 312
    },
    {
      id: 5,
      name: "Tozeur",
      location: "Tozeur, Tunisia",
      category: "Nature",
      rating: 4.6,
      image: "a.jpg",
      description: "Oasis du désert avec des palmeraies et une architecture unique.",
      price: "Gratuit",
      reviews: 156
    },
    {
      id: 6,
      name: "Bizerte",
      location: "Bizerte, Tunisia",
      category: "plage",
      rating: 4.8,
      image: "l.jpg",
      description: "Île paradisiaque aux plages de sable fin.",
      price: "8 TND",
      reviews: 278
    }
  ];

  const categories = [
    { value: 'all', label: 'Toutes catégories' },
    { value: 'nature', label: 'Nature' },
    { value: 'culturel', label: 'Culturel' },
    { value: 'historique', label: 'Historique' },
    { value: 'plage', label: 'Plage' }
  ];

  // Filtrage des résultats basé sur la recherche
  useEffect(() => {
    let results = allPlaces;
    
    // Filtrer par terme de recherche
    if (query) {
      results = results.filter(place =>
        place.name.toLowerCase().includes(query.toLowerCase()) ||
        place.location.toLowerCase().includes(query.toLowerCase()) ||
        place.category.toLowerCase().includes(query.toLowerCase()) ||
        place.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    // Filtrer par catégorie
    if (selectedCategory !== 'all') {
      results = results.filter(place => 
        place.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    
    setFilteredResults(results);
  }, [query, selectedCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Header avec barre de recherche */}
      <div className="bg-white shadow-sm py-3">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-4">
              <Link to="/" className="text-decoration-none">
                <h2 className="text-success mb-0">TuniTrip</h2>
              </Link>
            </div>
            <div className="col-md-8">
              <form onSubmit={handleSearch}>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Rechercher un lieu..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button className="btn btn-success btn-lg" type="submit">
                    <i className="fas fa-search"></i> Rechercher
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-3">
            <div className="card">
              <div className="card-header bg-white">
                <h5 className="mb-0">Filtres</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label className="form-label fw-bold">Catégorie</label>
                  <select 
                    className="form-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">Note minimale</label>
                  <select className="form-select">
                    <option>Toutes les notes</option>
                    <option>4.5+ ⭐</option>
                    <option>4.0+ ⭐</option>
                    <option>3.5+ ⭐</option>
                  </select>
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">Prix</label>
                  <select className="form-select">
                    <option>Tous les prix</option>
                    <option>Gratuit</option>
                    <option>Payant</option>
                  </select>
                </div>
                
                <button 
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                  }}
                >
                  Réinitialiser les filtres
                </button>
              </div>
            </div>
          </div>

          {/* Résultats de recherche */}
          <div className="col-md-9">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="mb-1">
                  {query ? `Résultats pour "${query}"` : 'Tous les lieux'}
                </h2>
                <p className="text-muted mb-0">
                  {filteredResults.length} lieu{filteredResults.length !== 1 ? 'x' : ''} trouvé{filteredResults.length !== 1 ? 's' : ''}
                </p>
              </div>
              
              <div>
                <select className="form-select">
                  <option>Trier par: Pertinence</option>
                  <option>Note décroissante</option>
                  <option>Nom A-Z</option>
                  <option>Prix croissant</option>
                </select>
              </div>
            </div>

            {filteredResults.length === 0 ? (
              <div className="text-center py-5">
                <div className="display-1 text-muted">
                  <i className="fas fa-search"></i>
                </div>
                <h3 className="mt-3">Aucun résultat trouvé</h3>
                <p className="text-muted">
                  Essayez de modifier vos critères de recherche ou vos filtres.
                </p>
                <button 
                  className="btn btn-success"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                  }}
                >
                  Voir tous les lieux
                </button>
              </div>
            ) : (
              <div className="row">
                {filteredResults.map(place => (
                  <div key={place.id} className="col-lg-6 mb-4">
                    <div className="card h-100 shadow-sm">
                      <div className="position-relative">
                        <img 
                          src={place.image} 
                          className="card-img-top" 
                          alt={place.name}
                          style={{ height: '200px', objectFit: 'cover' }}
                        />
                        <div className="position-absolute top-0 end-0 m-2">
                          <span className="badge bg-success">
                            {place.rating} ⭐
                          </span>
                        </div>
                        <div className="position-absolute top-0 start-0 m-2">
                          <span className="badge bg-info text-dark">
                            {place.category}
                          </span>
                        </div>
                      </div>
                      
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title">{place.name}</h5>
                        <p className="card-text text-muted small mb-2">
                          <i className="fas fa-map-marker-alt me-1"></i>
                          {place.location}
                        </p>
                        <p className="card-text flex-grow-1">
                          {place.description}
                        </p>
                        
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div>
                            <span className="fw-bold text-success">{place.price}</span>
                            <small className="text-muted d-block">
                              {place.reviews} avis
                            </small>
                          </div>
                          <div>
                            <Link 
                              to={`/place/${place.id}`} 
                              className="btn btn-outline-success btn-sm me-2"
                            >
                              <i className="fas fa-info-circle me-1"></i>
                              Détails
                            </Link>
                            <button className="btn btn-outline-primary btn-sm">
                              <i className="far fa-heart"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {filteredResults.length > 0 && (
              <nav aria-label="Page navigation" className="mt-4">
                <ul className="pagination justify-content-center">
                  <li className="page-item disabled">
                    <a className="page-link" href="#" tabIndex="-1" aria-disabled="true">
                      Précédent
                    </a>
                  </li>
                  <li className="page-item active"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                  <li className="page-item">
                    <a className="page-link" href="#">Suivant</a>
                  </li>
                </ul>
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;