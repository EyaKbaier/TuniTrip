import { Link } from 'react-router-dom';

const PlaceCard = ({ place }) => {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="position-relative">
        <img 
          src={place.image} 
          alt={place.name}
          className="card-img-top"
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="position-absolute top-0 end-0 m-2">
          <span className="badge bg-success">{place.category}</span>
        </div>
        <div className="position-absolute top-0 start-0 m-2">
          <span className="badge bg-warning text-dark">
            <i className="bi bi-star-fill me-1"></i>
            {place.rating}
          </span>
        </div>
      </div>
      
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{place.name}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {place.description}
        </p>
        
        <div className="mb-3">
          <div className="d-flex align-items-center text-muted small mb-1">
            <i className="bi bi-geo-alt me-2"></i>
            {place.location}
          </div>
          <div className="d-flex align-items-center text-muted small">
            <i className="bi bi-tag me-2"></i>
            {place.price}
          </div>
        </div>
        
        <Link 
          to={`/place/${place.id}`} 
          className="btn btn-outline-success btn-sm mt-auto"
        >
          Voir détails
        </Link>
      </div>
    </div>
  );
};

export default PlaceCard;