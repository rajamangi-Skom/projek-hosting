import { useState, useEffect } from "react";
import "./Navbar.css";

const MENU_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar({ setSearch }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");


  useEffect(() => {
    const handleScroll = () => {
      const sections = MENU_ITEMS.map((item) =>
        document.querySelector(item.href),
      );

      sections.forEach((sec) => {
        if (sec) {
          const top = window.scrollY;
          const offset = sec.offsetTop - 120;
          const height = sec.offsetHeight;

          if (top >= offset && top < offset + height) {
            setActive(`#${sec.id}`);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        
        <h2 className="logo">RajaDev</h2>

      
        <button
          className={`menu-btn ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          <span />
          <span />
          <span />
        </button>


        <div className={`nav-menu ${open ? "active" : ""}`}>
          {MENU_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? "active-link" : ""}
              onClick={() => handleLinkClick(item.href)}
            >
              {item.label}
            </a>
          ))}

         
          <div className="search-box">
            <input
              type="text"
              placeholder="Search project..."
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
