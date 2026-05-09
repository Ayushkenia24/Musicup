import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { userAvatar } from '../../data/songAssets';
import { navigationItems } from '../../routes/navigation';
import BrandLogo from '../UI/BrandLogo';
import './Sidebar.scss';

export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <NavLink className="sidebar__logo" to="/for-you" aria-label="Musicup home">
        <BrandLogo />
      </NavLink>

      <nav className="sidebar__nav">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span className="sidebar__indicator" layoutId="sidebar-active-indicator" />}
                  <Icon className="sidebar__link-icon" aria-hidden="true" />
                  <span className="sidebar__link-label">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar__profile" aria-label="Signed in profile">
        <img src={userAvatar} alt="User profile" />
      </div>
    </aside>
  );
}
