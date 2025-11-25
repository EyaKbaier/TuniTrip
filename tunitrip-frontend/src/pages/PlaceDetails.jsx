import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPlace } from "../services/placesService";

const PlaceDetails = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    loadPlace();
  }, []);

  const loadPlace = async () => {
    const data = await getPlace(id);
    setPlace(data);
  };

  if (!place) {
    return (
      <div className="container mt-5">
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2>{place.name}</h2>
      <p>{place.description}</p>
      <p><strong>Catégorie :</strong> {place.category}</p>

      <div className="mt-4">
        <h4>Images</h4>
        {place.images?.length > 0 ? (
          place.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt="place"
              style={{ width: "200px", marginRight: "10px" }}
            />
          ))
        ) : (
          <p>Aucune image disponible.</p>
        )}
      </div>
    </div>
  );
};

export default PlaceDetails;
