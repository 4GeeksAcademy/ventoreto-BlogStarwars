
import React from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Favorites = () => {
    const { store, dispatch } = useGlobalReducer();

    const handleRemoveFavorite = (item) => {
        dispatch({ type: "remove_favorite", payload: item });
    };

    return (
        <div className="container text-center mt-5">
            <h1>My Favorites</h1>
            
            {store.favorites.length === 0 ? (
                <div className="mt-5">
                    <p>You have no favorites yet. Go explore the galaxy and add some!</p>
                    <Link to="/" className="btn btn-primary btn-lg mt-3">Start Exploring</Link>
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-md-3 g-4 mt-3">
                    {store.favorites.map((item) => {
                        const imageUrl = `https://starwars-visualguide.com/assets/img/${item.type === 'people' ? 'characters' : item.type}/${item.uid}.jpg`;
                        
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
                                        <p className="card-text text-capitalize"><small>Type: {item.type}</small></p>
                                    </div>
                                    <div className="card-footer d-flex justify-content-between">
                                        <Link to={`/single/${item.type}/${item.uid}`} className="btn btn-primary">
                                            Details
                                        </Link>
                                        <button 
                                            className="btn btn-danger"
                                            onClick={() => handleRemoveFavorite(item)}
                                        >
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};