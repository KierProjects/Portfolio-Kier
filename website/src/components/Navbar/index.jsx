import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<nav className="navbar">
			<div className="navbar-logo">Kier Harny Seno Rosalejos</div>
			<ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
				<li>
					<a href="#hero" onClick={() => setMenuOpen(false)}>
						Hero
					</a>
				</li>
				<li>
					<a href="#skills" onClick={() => setMenuOpen(false)}>
						Skills
					</a>
				</li>
				<li>
					<a href="#projects" onClick={() => setMenuOpen(false)}>
						Projects
					</a>
				</li>
				<li>
					<a href="#contact" onClick={() => setMenuOpen(false)}>
						Contact
					</a>
				</li>
			</ul>
			<div
				className="navbar-toggle"
				onClick={() => setMenuOpen(!menuOpen)}
			>
				{menuOpen ? <FaTimes /> : <FaBars />}
			</div>
		</nav>
	);
}
export default Navbar;
