
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx"; 

export const Navbar = () => {
    const { store } = useGlobalReducer();

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container">
                <Link to="/" className="navbar-brand mb-0 h1">
                    Star Wars Database
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link to="/people" className="nav-link">Characters</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/planets" className="nav-link">Planets</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/vehicles" className="nav-link">Vehicles</Link>
                        </li>
                        
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                id="navbarDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Favorites <span className="badge bg-secondary">{store.favorites.length}</span>
                            </a>
                            <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                {store.favorites.length === 0 ? (
                                    <li><span className="dropdown-item">No favorites yet</span></li>
                                ) : (
                                    <li><Link className="dropdown-item" to="/favorites">See all favorites</Link></li>
                                )}
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};