import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { customer, role, logout } = useAuth();

  return (
    <aside className="sidebar">
      <NavLink to="/my-parcels" className="brand" aria-label="SwiftParcel dashboard">
        <span className="brand-mark"><span /></span>
        <span>Swift<span>Parcel</span></span>
      </NavLink>

      <nav className="sidebar-nav" aria-label="Primary navigation">
        <NavLink to="/book" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-icon">＋</span><span>Book shipment</span>
        </NavLink>
        <NavLink to="/my-parcels" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-icon">◇</span><span>My parcels</span>
        </NavLink>
        {role === 'agent' && (
          <NavLink to="/agent" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <span className="nav-icon">⌁</span><span>Operations</span>
          </NavLink>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="profile-chip">
          <div className="avatar">{customer?.name?.charAt(0)?.toUpperCase() || 'S'}</div>
          <div className="profile-copy"><strong>{customer?.name || 'Swift user'}</strong><span>{role || 'customer'}</span></div>
        </div>
        <button className="icon-button logout-button" type="button" onClick={logout} title="Logout">↗</button>
      </div>
    </aside>
  );
}
