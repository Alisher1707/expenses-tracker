import React, { useState, useEffect, useRef } from 'react';
import Modal from './Modal';
import './ProfileModal.css';

const ProfileModal = ({ isOpen, onClose }) => {
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    avatar: null
  });

  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);

  // Load user data from localStorage when modal opens
  useEffect(() => {
    if (isOpen) {
      const userSession = localStorage.getItem('userSession');
      const userProfile = localStorage.getItem('userProfile');

      if (userSession) {
        const sessionData = JSON.parse(userSession);
        const profileData = userProfile ? JSON.parse(userProfile) : {};

        setProfile({
          firstName: sessionData.firstName || profileData.firstName || '',
          lastName: sessionData.lastName || profileData.lastName || '',
          email: sessionData.email || profileData.email || '',
          phone: profileData.phone || '',
          dateOfBirth: profileData.dateOfBirth || '',
          avatar: profileData.avatar || null
        });
      }
    }
  }, [isOpen]);

  const formatPhoneNumber = (value) => {
    // Remove all non-numeric characters
    const numericValue = value.replace(/\D/g, '');

    // Format as +998 XX XXX XX XX
    if (numericValue.length <= 3) {
      return numericValue;
    } else if (numericValue.length <= 5) {
      return `+${numericValue.slice(0, 3)} ${numericValue.slice(3)}`;
    } else if (numericValue.length <= 8) {
      return `+${numericValue.slice(0, 3)} ${numericValue.slice(3, 5)} ${numericValue.slice(5)}`;
    } else if (numericValue.length <= 10) {
      return `+${numericValue.slice(0, 3)} ${numericValue.slice(3, 5)} ${numericValue.slice(5, 8)} ${numericValue.slice(8)}`;
    } else {
      return `+${numericValue.slice(0, 3)} ${numericValue.slice(3, 5)} ${numericValue.slice(5, 8)} ${numericValue.slice(8, 10)} ${numericValue.slice(10, 12)}`;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // Save profile to localStorage
    localStorage.setItem('userProfile', JSON.stringify(profile));

    // Update session data if firstName/lastName changed
    const userSession = localStorage.getItem('userSession');
    if (userSession) {
      const sessionData = JSON.parse(userSession);
      const updatedSession = {
        ...sessionData,
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email
      };
      localStorage.setItem('userSession', JSON.stringify(updatedSession));
    }

    console.log('Profile saved:', profile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset changes - reload from localStorage
    const userSession = localStorage.getItem('userSession');
    const userProfile = localStorage.getItem('userProfile');

    if (userSession) {
      const sessionData = JSON.parse(userSession);
      const profileData = userProfile ? JSON.parse(userProfile) : {};

      setProfile({
        firstName: sessionData.firstName || profileData.firstName || '',
        lastName: sessionData.lastName || profileData.lastName || '',
        email: sessionData.email || profileData.email || '',
        phone: profileData.phone || '',
        dateOfBirth: profileData.dateOfBirth || '',
        avatar: profileData.avatar || null
      });
    }
    setIsEditing(false);
  };

  const handleChangePhoto = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }

      // Read file as data URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfile(prev => ({
          ...prev,
          avatar: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitials = () => {
    const firstInitial = profile.firstName ? profile.firstName.charAt(0) : '';
    const lastInitial = profile.lastName ? profile.lastName.charAt(0) : '';
    return `${firstInitial}${lastInitial}`.toUpperCase() || 'U';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Profile"
    >
      <div className="profile-content">
        {/* Avatar Section */}
        <div className="profile-avatar-section">
          <div className="large-avatar">
            {profile.avatar ? (
              <img src={profile.avatar} alt="Profile" />
            ) : (
              <span>{getInitials()}</span>
            )}
          </div>
          {isEditing && (
            <>
              <button
                className="change-avatar-btn"
                onClick={handleChangePhoto}
                type="button"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
                Change Photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </>
          )}
        </div>

        {/* Profile Information */}
        <div className="profile-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleInputChange}
                />
              ) : (
                <div className="form-value">{profile.firstName}</div>
              )}
            </div>

            <div className="form-group">
              <label>Last Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleInputChange}
                />
              ) : (
                <div className="form-value">{profile.lastName}</div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleInputChange}
              />
            ) : (
              <div className="form-value">{profile.email}</div>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            {isEditing ? (
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
              />
            ) : (
              <div className="form-value">{profile.phone || 'Not specified'}</div>
            )}
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            {isEditing ? (
              <input
                type="date"
                name="dateOfBirth"
                value={profile.dateOfBirth}
                onChange={handleInputChange}
                placeholder="Select your date of birth"
              />
            ) : (
              <div className="form-value">
                {profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }) : 'Not specified'}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="profile-actions">
          {isEditing ? (
            <div className="edit-actions">
              <button
                type="button"
                onClick={handleCancel}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="btn-save"
              >
                Save Changes
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="btn-edit"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ProfileModal;