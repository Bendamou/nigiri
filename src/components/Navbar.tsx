import { MoonIcon, SunIcon } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

import logo from '../assets/images/nigiri.png';
import logoBlack from '../assets/images/nigiri_black.png';
import './Navbar.css';

interface NavbarProps {
  toggleTheme: () => void;
  isDark: boolean;
}

export default function Navbar({ toggleTheme, isDark }: NavbarProps) {
  return (
      <nav className="sfy-navbar">
        <div className="sfy-navbar-inner">

          {/* STRUCTURE GAUCHE : Logo */}
          <Link to="/" aria-label="Retour à l'accueil" className="sfy-logo-link">
            <img
                src={isDark ? logoBlack : logo}
                alt="Logo Nigiri House"
                className="sfy-logo-img"
            />
          </Link>

          {/* STRUCTURE DROITE : Actions minimalistes */}
          <div className="sfy-actions">
            <button
                onClick={toggleTheme}
                className="sfy-theme-toggle"
                title="Changer le thème"
                aria-label={isDark ? "Passer au thème clair" : "Passer au thème sombre"}
            >
              {isDark ? <SunIcon size={22} weight="light" /> : <MoonIcon size={22} weight="light" />}
            </button>
          </div>

        </div>
      </nav>
  );
}