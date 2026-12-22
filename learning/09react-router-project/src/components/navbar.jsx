import { NavLink } from "react-router-dom";

function Navbar() {
    const linkStyle = ({ isActive }) =>
        isActive
            ? "text-orange-500 font-bold"
            : "text-gray-700";

    return (
        <nav className="flex gap-6 p-4">
            <NavLink to="/" end className={linkStyle}>
                Home
            </NavLink>

            <NavLink to="/about" className={linkStyle}>
                About
            </NavLink>

            <NavLink to="/contact" className={linkStyle}>
                Contact
            </NavLink>

            <NavLink to="/login" className={linkStyle}>
                Login
            </NavLink>

            <NavLink to="/dashboard" className={linkStyle}>
                Dashboard
            </NavLink>
        </nav>
    );
}

export default Navbar;