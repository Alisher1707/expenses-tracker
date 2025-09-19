import React, { useState, useRef, useEffect } from 'react';
import SettingsModal from './SettingsModal';
import ProfileModal from './ProfileModal';
import HelpModal from './HelpModal';
import LogoutConfirmModal from './LogoutConfirmModal';
import './Navbar.css';

const Navbar = ({ onLogout }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    avatar: null
  });
  const profileRef = useRef(null);

  // Load user data from localStorage
  useEffect(() => {
    const loadUserData = () => {
      const userSession = localStorage.getItem('userSession');
      const userProfile = localStorage.getItem('userProfile');

      if (userSession) {
        const sessionData = JSON.parse(userSession);
        const profileData = userProfile ? JSON.parse(userProfile) : {};

        setUserData({
          firstName: sessionData.firstName || profileData.firstName || 'User',
          lastName: sessionData.lastName || profileData.lastName || '',
          email: sessionData.email || profileData.email || 'user@example.com',
          avatar: profileData.avatar || null
        });
      }
    };

    loadUserData();

    // Listen for storage changes (when profile is updated)
    const handleStorageChange = () => {
      loadUserData();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMenuClick = (action) => {
    setIsProfileOpen(false);
    setActiveModal(action.toLowerCase());
  };

  const closeModal = () => {
    setActiveModal(null);
    // Reload user data when modal closes (in case profile was updated)
    const userSession = localStorage.getItem('userSession');
    const userProfile = localStorage.getItem('userProfile');

    if (userSession) {
      const sessionData = JSON.parse(userSession);
      const profileData = userProfile ? JSON.parse(userProfile) : {};

      setUserData({
        firstName: sessionData.firstName || profileData.firstName || 'User',
        lastName: sessionData.lastName || profileData.lastName || '',
        email: sessionData.email || profileData.email || 'user@example.com',
        avatar: profileData.avatar || null
      });
    }
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    setActiveModal(null);
  };

  const getInitials = () => {
    const firstInitial = userData.firstName ? userData.firstName.charAt(0) : '';
    const lastInitial = userData.lastName ? userData.lastName.charAt(0) : '';
    return `${firstInitial}${lastInitial}`.toUpperCase() || 'U';
  };

  const getFullName = () => {
    const fullName = `${userData.firstName} ${userData.lastName}`.trim();
    return fullName || 'User';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">💰</span>
          <span className="logo-text">My Expenses</span>
        </div>

        <div className="navbar-profile" ref={profileRef}>
          <div className="profile-icon" onClick={toggleProfile}>
            {userData.avatar ? (
              <img
                src={userData.avatar}
                alt="Profile"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover'
                }}
              />
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M20 21a8 8 0 1 0-16 0" stroke="currentColor" strokeWidth="2"/>
              </svg>
            )}
          </div>

          {isProfileOpen && (
            <div className="profile-dropdown">
              <div className="profile-header">
                <div className="profile-avatar">
                  {userData.avatar ? (
                    <img src={userData.avatar} alt="Profile" style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}} />
                  ) : (
                    <span>{getInitials()}</span>
                  )}
                </div>
                <div className="profile-info">
                  <h4>{getFullName()}</h4>
                  <p>{userData.email}</p>
                </div>
              </div>

              <div className="profile-menu">
                <button
                  className="menu-item"
                  onClick={() => handleMenuClick('Profile')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  Profile
                </button>

                <button
                  className="menu-item"
                  onClick={() => handleMenuClick('Settings')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 1v6m0 6v6"/>
                    <path d="m21 12-6-6m-6 6-6-6"/>
                  </svg>
                  Settings
                </button>

                <button
                  className="menu-item"
                  onClick={() => handleMenuClick('Help')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                    <path d="M12 17h.01"/>
                  </svg>
                  Help & Support
                </button>

                <div className="menu-divider"></div>

                <button
                  className="menu-item logout"
                  onClick={() => handleMenuClick('Logout')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16,17 21,12 16,7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <ProfileModal
        isOpen={activeModal === 'profile'}
        onClose={closeModal}
      />

      <SettingsModal
        isOpen={activeModal === 'settings'}
        onClose={closeModal}
      />

      <HelpModal
        isOpen={activeModal === 'help'}
        onClose={closeModal}
      />

      <LogoutConfirmModal
        isOpen={activeModal === 'logout'}
        onClose={closeModal}
        onConfirm={handleLogout}
      />
    </nav>
  );
};

export default Navbar;