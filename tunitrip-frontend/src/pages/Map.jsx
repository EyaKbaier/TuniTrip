import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Correction pour les icônes Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Map = () => {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Données des lieux touristiques
  const touristPlaces = [
    {
      id: 1,
      name: "Sidi Bou Saïd",
      lat: 36.8686,
      lng: 10.3416,
      category: "Village",
      description: "Village emblématique aux maisons blanches et bleues surplombant la Méditerranée.",
      image: "https://picsum.photos/300/200?random=1",
      rating: 4.8,
      
    },
    {
      id: 2,
      name: "Amphithéâtre d'El Jem",
      lat: 35.2964,
      lng: 10.7069,
      category: "Historique",
      description: "Amphithéâtre romain classé au patrimoine de l'UNESCO, l'un des plus grands au monde.",
      image: "https://picsum.photos/300/200?random=2",
      rating: 4.9,
      
    },
    {
      id: 3,
      name: "Djerba",
      lat: 33.8076,
      lng: 10.8451,
      category: "Plage",
      description: "Île paradisiaque aux plages de sable fin et aux maisons blanches traditionnelles.",
      image: "https://picsum.photos/300/200?random=3",
      rating: 4.7,
      
    },
    {
      id: 4,
      name: "Tozeur",
      lat: 33.9197,
      lng: 8.1335,
      category: "Désert",
      description: "Oasis du désert avec des palmeraies uniques et une architecture traditionnelle.",
      image: "https://picsum.photos/300/200?random=4",
      rating: 4.6,
      
    },
    {
      id: 5,
      name: "Carthage",
      lat: 36.8529,
      lng: 10.3233,
      category: "Archéologie",
      description: "Site archéologique de l'ancienne civilisation carthaginoise.",
      image: "https://picsum.photos/300/200?random=5",
      rating: 4.8,
      
    }
  ];

  const categories = [
    { value: 'all', label: 'Toutes les catégories', icon: 'bi bi-grid' },
    { value: 'Village', label: 'Villages', icon: 'bi bi-house' },
    { value: 'Historique', label: 'Sites Historiques', icon: 'bi bi-building' },
    { value: 'Plage', label: 'Plages', icon: 'bi bi-water' },
    { value: 'Désert', label: 'Désert', icon: 'bi bi-sun' },
    { value: 'Archéologie', label: 'Archéologie', icon: 'bi bi-compass' }
  ];

  // Filtrer les lieux par catégorie
  const filteredPlaces = selectedCategory === 'all' 
    ? touristPlaces 
    : touristPlaces.filter(place => place.category === selectedCategory);

  // Composant pour centrer la carte sur le lieu sélectionné
  function CenterMap({ place }) {
    const map = useMap();
    useEffect(() => {
      if (place) {
        map.setView([place.lat, place.lng], 12);
      }
    }, [place, map]);
    return null;
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* En-tête */}
      <div className="bg-success text-white py-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="display-5 fw-bold mb-2">
                <i className="bi bi-map me-3"></i>
                Carte Interactive
              </h1>
              <p className="lead mb-0">
                Découvrez les lieux touristiques de Tunisie sur la carte
              </p>
            </div>
            <div className="col-md-4 text-md-end">
              <div className="d-flex gap-2 justify-content-md-end justify-content-start mt-3 mt-md-0">
                <button className="btn btn-light btn-sm">
                  <i className="bi bi-geo-alt me-1"></i>
                  Ma position
                </button>
                <button className="btn btn-outline-light btn-sm">
                  <i className="bi bi-download me-1"></i>
                  Exporter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid p-0">
        <div className="row g-0">
          {/* Carte Leaflet */}
          <div className="col-lg-8">
            <MapContainer
              center={[34.0, 9.0]}
              zoom={7}
              style={{ height: 'calc(100vh - 76px)', width: '100%' }}
              scrollWheelZoom={true}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              
              {filteredPlaces.map(place => (
                <Marker
                  key={place.id}
                  position={[place.lat, place.lng]}
                  eventHandlers={{
                    click: () => setSelectedPlace(place)
                  }}
                >
                  <Popup>
                    <div>
                      <h6>{place.name}</h6>
                      <p className="mb-1"><strong>Catégorie:</strong> {place.category}</p>
                      <p className="mb-1"><strong>Note:</strong> {place.rating} ⭐</p>
                      
                      <button 
                        className="btn btn-sm btn-success"
                        onClick={() => setSelectedPlace(place)}
                      >
                        <i className="bi bi-info-circle me-1"></i>
                        Voir détails
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}
              
              <CenterMap place={selectedPlace} />
            </MapContainer>
          </div>

          {/* Panneau latéral des lieux */}
          <div className="col-lg-4">
            <div 
              className="bg-white h-100 p-4 overflow-auto"
              style={{ maxHeight: 'calc(100vh - 76px)' }}
            >
              {/* Filtres */}
              <div className="mb-4">
                <h3 className="fw-bold mb-3">
                  <i className="bi bi-filter me-2"></i>
                  Filtres
                </h3>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    <i className="bi bi-tags me-1"></i>
                    Catégorie
                  </label>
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
                  <label className="form-label fw-bold">
                    <i className="bi bi-star me-1"></i>
                    Note minimale
                  </label>
                  <select className="form-select">
                    <option>Toutes les notes</option>
                    <option>4.5+ ⭐</option>
                    <option>4.0+ ⭐</option>
                    <option>3.5+ ⭐</option>
                  </select>
                </div>

                <div className="d-grid gap-2">
                  <button 
                    className="btn btn-outline-secondary"
                    onClick={() => setSelectedCategory('all')}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Réinitialiser les filtres
                  </button>
                </div>
              </div>

              {/* Statistiques */}
              <div className="bg-light rounded p-3 mb-4">
                <h6 className="fw-bold mb-3">
                  <i className="bi bi-graph-up me-1"></i>
                  Statistiques
                </h6>
                <div className="row text-center">
                  <div className="col-6">
                    <div className="h5 fw-bold text-success">{filteredPlaces.length}</div>
                    <small className="text-muted">Lieux</small>
                  </div>
                  <div className="col-6">
                    <div className="h5 fw-bold text-success">{categories.length}</div>
                    <small className="text-muted">Catégories</small>
                  </div>
                </div>
              </div>

              {/* Liste des lieux */}
              <div>
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-geo me-1"></i>
                  Lieux ({filteredPlaces.length})
                </h5>
                
                <div className="list-group">
                  {filteredPlaces.map(place => (
                    <div
                      key={place.id}
                      className={`list-group-item list-group-item-action cursor-pointer ${
                        selectedPlace?.id === place.id ? 'active' : ''
                      }`}
                      onClick={() => setSelectedPlace(place)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex align-items-start">
                        <img 
                          src={place.image} 
                          alt={place.name}
                          className="rounded me-3"
                          style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                        />
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <h6 className="mb-1 fw-bold">{place.name}</h6>
                            <span className="badge bg-success small">
                              {place.rating} ⭐
                            </span>
                          </div>
                          <small className="text-muted d-block mb-1">
                            <i className="bi bi-geo-alt me-1"></i>
                            {place.category}
                          </small>
                          <small className="text-success fw-bold">
                            <i className="bi bi-tag me-1"></i>
                            {place.price}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Détails du lieu sélectionné */}
              {selectedPlace && (
                <div className="mt-4 p-3 bg-light rounded">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="fw-bold mb-0">{selectedPlace.name}</h5>
                    <button 
                      className="btn btn-close btn-sm"
                      onClick={() => setSelectedPlace(null)}
                    ></button>
                  </div>
                  
                  <div className="mb-3">
                    <span className="badge bg-success me-2">
                      {selectedPlace.category}
                    </span>
                    <span className="badge bg-warning text-dark">
                      {selectedPlace.rating} ⭐
                    </span>
                  </div>

                  <img 
                    src={selectedPlace.image} 
                    alt={selectedPlace.name}
                    className="img-fluid rounded mb-3"
                  />

                  <p className="mb-3">{selectedPlace.description}</p>

                  <div className="row text-center mb-3">
                    <div className="col-4">
                     
                      
                    </div>
                    <div className="col-4">
                      <div className="text-success">
                        <i className="bi bi-star fs-5"></i>
                      </div>
                      <small className="text-muted">Note</small>
                      <div className="fw-bold">{selectedPlace.rating}/5</div>
                    </div>
                    <div className="col-4">
                      <div className="text-success">
                        <i className="bi bi-geo fs-5"></i>
                      </div>
                      <small className="text-muted">Catégorie</small>
                      <div className="fw-bold">{selectedPlace.category}</div>
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <button className="btn btn-success">
                      <i className="bi bi-info-circle me-1"></i>
                      Voir les détails complets
                    </button>
                    <button className="btn btn-outline-primary">
                      <i className="bi bi-heart me-1"></i>
                      Ajouter aux favoris
                    </button>
                    <button className="btn btn-outline-secondary">
                      <i className="bi bi-share me-1"></i>
                      Partager ce lieu
                    </button>
                  </div>
                </div>
              )}

              {/* Footer du panneau */}
              {!selectedPlace && (
                <div className="text-center mt-4 pt-3 border-top">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    Cliquez sur un lieu ou un marqueur pour voir les détails
                  </small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;