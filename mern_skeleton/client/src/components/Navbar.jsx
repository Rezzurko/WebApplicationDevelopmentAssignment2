
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import signature from "../assets/signature.png";

function Navbar() {
    const { user, signout, isAuthenticated, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleSignout = async () => {
        await signout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <div className="logo">
                <img src={signature} alt="Signature" />
            </div>

            <div className="nav-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/projects">Projects</NavLink>
                <NavLink to="/education">Education</NavLink>
                <NavLink to="/services">Services</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                
                {isAdmin && <NavLink to="/admin">Admin</NavLink>}
                
                {isAuthenticated ? (
                    <>
                        <span>{user?.name}</span>
                        <button onClick={handleSignout}>Sign Out</button>
                    </>
                ) : (
                    <>
                        <NavLink to="/signin">Sign In</NavLink>
                        <NavLink to="/signup">Sign Up</NavLink>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
