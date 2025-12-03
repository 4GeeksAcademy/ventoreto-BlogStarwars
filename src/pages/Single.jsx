
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Single = () => {
    const { store, dispatch } = useGlobalReducer();
    const { theId, type } = useParams(); 
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getDetails = async () => {
            try {
                const response = await fetch(`https://www.swapi.tech/api/${type}/${theId}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch details");
                }
                const data = await response.json();
                setDetails(data.result.properties);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        getDetails();
    }, [theId, type]);

    const handleToggleFavorite = () => {
        const favoriteItem = {
            uid: theId, 
            name: details?.name || details?.title || "Unknown",
            type: type
        };

        const isFavorite = store.favorites.some(fav => fav.uid === theId);
        if (isFavorite) {
            dispatch({ type: "remove_favorite", payload: favoriteItem });
        } else {
            dispatch({ type: "add_favorite", payload: favoriteItem });
        }
    };
    
    if (loading) {
        return <div className="text-center mt-5"><div className="spinner-border" role="status"></div></div>;
    }

    if (error) {
        return <div className="alert alert-danger" role="alert">Error: {error}</div>;
    }

    const isFavorite = store.favorites.some(fav => fav.uid === theId);
    const imageUrl = `https://starwars-visualguide.com/assets/img/${type === 'people' ? 'characters' : type}/${theId}.jpg`;

    return (
        <div className="container mt-5">
            <div className="card mb-3">
                <div className="row g-0">
                    <div className="col-md-4">
                        <img 
                            src={imageUrl} 
                            className="img-fluid rounded-start h-100 object-fit-cover" 
                            alt={details.name || details.title}
                            onError={(e) => { e.target.onerror = null; e.target.src="https://starwars-visualguide.com/assets/img/placeholder.jpg"; }}
                        />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h1 className="card-title">{details.name || details.title}</h1>
                            <p className="card-text">
                                {type === 'people' && details.description}
                            </p>
                            <button 
                                className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
                                onClick={handleToggleFavorite}
                            >
                                <i className={`fa${isFavorite ? "s" : "r"} fa-heart`}></i> {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card text-center">
                <div className="card-header bg-danger text-white">
                    <h4>Details</h4>
                </div>
                <div className="card-body">
                    <div className="row row-cols-2 row-cols-md-4 g-2">
                        {Object.entries(details).map(([key, value]) => (
                            <div key={key} className="col">
                                <strong className="text-capitalize">{key.replace('_', ' ')}:</strong>
                                <p>{value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="text-center mt-4">
                <Link to="/" className="btn btn-secondary">Back to Home</Link>
            </div>
        </div>
    );
};