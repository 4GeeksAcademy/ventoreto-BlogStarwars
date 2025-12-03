// src/pages/Vehicles.jsx

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Vehicles = () => {
    const { store, dispatch } = useGlobalReducer();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getVehicles = async () => {
            try {
                const response = await fetch("https://www.swapi.tech/api/vehicles/");
                if (!response.ok) {
                    throw new Error("Failed to fetch vehicles data");
                }
                const data = await response.json();
                dispatch({ type: "set_vehicles", payload: data.results });
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        if (store.vehicles.length === 0) {
            getVehicles();
        } else {
            setLoading(false);
        }
    }, [store.vehicles.length, dispatch]);

    const handleToggleFavorite = (item) => {
        const isFavorite = store.favorites.some(fav => fav.uid === item.uid);
        if (isFavorite) {
            dispatch({ type: "remove_favorite", payload: item });
        } else {
            dispatch({ type: "add_favorite", payload: item });
        }
    };

    if (loading) {
        return <div className="text-center mt-5"><div className="spinner-border" role="status"></div></div>;
    }

    if (error) {
        return <div className="alert alert-danger" role="alert">Error: {error}</div>;
    }

    return (
        <div className="container text-center mt-5">
            <h1>Vehicles</h1>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {store.vehicles.map((item) => {
                    const isFavorite = store.favorites.some(fav => fav.uid === item.uid);
                    const imageUrl = `https://starwars-visualguide.com/assets/img/vehicles/${item.uid}.jpg`;
                    
                    return (
                        <div key={item.uid} className="col">
                            <div className="card h-100">
                                <img 
                                    src={imageUrl} 
                                    className="card-img-top" 
                                    alt={item.name}
                                    onError={(e) => { e.target.onerror = null; e.target.src="https://starwars-visualguide.com/assets/img/placeholder.jpg"; }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title">{item.name}</h5>
                                </div>
                                <div className="card-footer d-flex justify-content-between">
                                    <Link to={`/single/vehicles/${item.uid}`} className="btn btn-primary">
                                        Details
                                    </Link>
                                    <button 
                                        className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
                                        onClick={() => handleToggleFavorite(item)}
                                    >
                                        <i className={`fa${isFavorite ? "s" : "r"} fa-heart`}></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};