import React, { JSX, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar(): JSX.Element {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  return (
    <nav className="nav" role="navigation" aria-label="main navigation">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/">EventPass</Link>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/events">Events</Link></li>
        </ul>

        <div className="profile-wrapper" ref={menuRef}>
          <button
            className="profile-btn"
            aria-haspopup="true"
            aria-expanded={open}
            onClick={(e) => {
              e.stopPropagation(); 
              setOpen((prev) => !prev);
            }}
            type="button"
          >
            <img
              src="/images/profile-default.png"
              alt="Profile"
              className="profile-avatar"
            />
          </button>

          {open && (
            <div
              className="profile-dropdown"
              role="menu"
              aria-label="Profile menu"
            >
              <Link to="/profile" className="dropdown-item" role="menuitem">My Profile</Link>
              <Link to="/my-tickets" className="dropdown-item" role="menuitem">My Tickets</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
