import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">🛡️</span>
                    <span className="logo-text">DMS</span>
                </Link>

                <ul className="nav-menu">
                    <li className="nav-item">
                        <Link to="/" className="nav-link">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/about" className="nav-link">About</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/donate" className="nav-link">Donate</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/volunteer" className="nav-link">Volunteer</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/contact" className="nav-link">Contact</Link>
                    </li>

                    {user ? (
                        <>
                            {isAdmin() && (
                                <li className="nav-item">
                                    <Link to="/admin/dashboard" className="nav-link admin-link">
                                        <span className="admin-icon">⚙️</span>
                                        Admin
                                    </Link>
                                </li>
                            )}
                            <li className="nav-item">
                                <span className="nav-user">Welcome, {user.name}</span>
                            </li>
                            <li className="nav-item">
                                <button onClick={handleLogout} className="nav-btn logout-btn">
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="nav-item">
                                <Link to="/login" className="nav-link">Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/register" className="nav-btn register-btn">Register</Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
