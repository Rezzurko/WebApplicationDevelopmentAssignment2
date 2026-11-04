import { NavLink } from "react-router-dom";
import signature from "../assets/signature.png";

function Navbar() {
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
            </div>
        </nav>
    );
}

export default Navbar;
