
import React, { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaTicketAlt, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate("/login");
    };

    const linkStyle = (path) =>
        `transition duration-300 ${
            location.pathname === path
                ? "text-purple-400 font-semibold"
                : "text-gray-300 hover:text-white"
        }`;

    return (
        <nav className="bg-gray-950 border-b border-gray-800 shadow-xl sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center h-20">

                    <Link
                        to="/"
                        className="flex items-center gap-3 text-white text-2xl font-bold"
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className="bg-purple-600 p-2 rounded-xl">
                            <FaTicketAlt className="text-white text-xl" />
                        </span>
                        EventHub
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className={linkStyle("/")}>
                            Explore Events
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    to={user.role === "admin" ? "/admin" : "/dashboard"}
                                    className={linkStyle(
                                        user.role === "admin" ? "/admin" : "/dashboard"
                                    )}
                                >
                                    Dashboard
                                </Link>

                                <span className="text-gray-400 text-sm">
                                    Hi, {user.name}
                                </span>

                                <button
                                    onClick={handleLogout}
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-semibold transition"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className={linkStyle("/login")}>
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-semibold transition shadow-lg shadow-purple-900/30"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        className="md:hidden text-white text-2xl"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                    >
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {menuOpen && (
                    <div className="md:hidden flex flex-col gap-5 pb-6 pt-2">
                        <Link
                            to="/"
                            onClick={() => setMenuOpen(false)}
                            className={linkStyle("/")}
                        >
                            Explore Events
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    to={user.role === "admin" ? "/admin" : "/dashboard"}
                                    onClick={() => setMenuOpen(false)}
                                    className="text-gray-300 hover:text-white"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="bg-purple-600 text-white px-5 py-2.5 rounded-lg"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-gray-300"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMenuOpen(false)}
                                    className="bg-purple-600 text-white px-5 py-2.5 rounded-lg text-center"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
