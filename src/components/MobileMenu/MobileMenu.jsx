import { NavLink } from 'react-router-dom';
import { Offcanvas } from 'react-bootstrap';
import { navigationItems } from '../../routes/navigation';
import BrandLogo from '../UI/BrandLogo';
import './MobileMenu.scss';

export default function MobileMenu({ show, onHide }) {
  return (
    <Offcanvas show={show} onHide={onHide} placement="start" className="mobile-menu" aria-labelledby="mobile-menu-title">
      <Offcanvas.Header closeButton closeVariant="white">
        <Offcanvas.Title id="mobile-menu-title" className="mobile-menu__title">
          <BrandLogo />
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`} onClick={onHide}>
                <Icon aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
