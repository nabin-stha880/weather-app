import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Weather', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return <header className="site-header"><nav className="navbar container" aria-label="Main navigation"><NavLink className="brand" to="/" onClick={() => setIsOpen(false)}><span aria-hidden="true">S</span> Skycast</NavLink><button className="menu-button" type="button" aria-expanded={isOpen} aria-controls="main-menu" aria-label="Toggle navigation menu" onClick={() => setIsOpen((open) => !open)}><span /><span /><span /></button><div id="main-menu" className={`nav-links ${isOpen ? 'open' : ''}`}>{navItems.map(({ to, label, end }) => <NavLink key={to} to={to} end={end} onClick={() => setIsOpen(false)}>{label}</NavLink>)}</div></nav></header>;
}
