import React, { useEffect, useState } from "react";
import { getAllPlaces } from "../services/placesService";
import { Link } from "react-router-dom";

function PlacesPage() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPlaces();
  }, []);

  const loadPlaces = async () => {
    const data = await getAllPlaces(search);
    setPlaces(data);
  };

  const handleSearch = () => {
    loadPlaces();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Liste des lieux</h2>

      <div className="d-flex mb-3">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Rechercher un lieu ou une catégorie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="btn btn-success" onClick={handleSearch}>
          Rechercher
        </button>
      </div>

      <div className="row">
        {places.map((place) => (
          <div className="col-md-4 mb-3" key={place._id}>
            <div className="card shadow-sm p-3">
              <h4>{place.name}</h4>
              <p>{place.description}</p>
              <small className="text-muted">Catégorie : {place.category}</small>

              <Link
                to={`/places/${place._id}`}
                className="btn btn-outline-success mt-3"
              >
                Voir détails
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlacesPage;
