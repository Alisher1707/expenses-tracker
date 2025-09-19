import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useTranslation } from '../utils/translations';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  const defaultSettings = {
    currency: 'UZS',
    language: 'en',
    theme: 'light',
    notifications: true,
    autoBackup: false,
    showDecimals: true,
    defaultCategory: '',
    budgetAlerts: true
  };

  const [settings, setSettings] = useState(defaultSettings);

  // Load settings from localStorage when modal opens
  useEffect(() => {
    if (isOpen) {
      const savedSettings = localStorage.getItem('appSettings');
      if (savedSettings) {
        try {
          const parsedSettings = JSON.parse(savedSettings);
          setSettings({ ...defaultSettings, ...parsedSettings });
        } catch (error) {
          console.error('Error loading settings:', error);
          setSettings(defaultSettings);
        }
      } else {
        setSettings(defaultSettings);
      }
    }
  }, [isOpen]);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));

    // Apply theme immediately when changed
    if (key === 'theme') {
      if (value !== 'auto') {
        document.documentElement.setAttribute('data-theme', value);
      } else {
        // Auto theme - detect system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
      }
    }
  };

  const handleSave = () => {
    try {
      const previousSettings = localStorage.getItem('appSettings');
      const previousLanguage = previousSettings ? JSON.parse(previousSettings).language : 'en';

      // Save settings to localStorage
      localStorage.setItem('appSettings', JSON.stringify(settings));
      console.log('Settings saved:', settings);

      // Apply theme immediately if changed
      if (settings.theme !== 'auto') {
        document.documentElement.setAttribute('data-theme', settings.theme);
      } else {
        // Auto theme - detect system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
      }

      // If language changed, refresh the page
      if (settings.language !== previousLanguage) {
        window.location.reload();
      } else {
        onClose();
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleReset = () => {
    setSettings(defaultSettings);
  };

  const handleCancel = () => {
    // Reset to saved settings when canceling
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsedSettings });
      } catch (error) {
        setSettings(defaultSettings);
      }
    } else {
      setSettings(defaultSettings);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('settings')}
    >
      <div className="settings-content">

        {/* General Settings */}
        <div className="settings-section">
          <h3 className="section-title">{t('general')}</h3>

          <div className="setting-item">
            <label>{t('currency')}</label>
            <select
              value={settings.currency}
              onChange={(e) => handleSettingChange('currency', e.target.value)}
            >
              <option value="UZS">{t('uzbekSom')}</option>
              <option value="USD">{t('usDollar')}</option>
              <option value="EUR">{t('euro')}</option>
              <option value="RUB">{t('russianRuble')}</option>
            </select>
          </div>

          <div className="setting-item">
            <label>{t('language')}</label>
            <select
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
            >
              <option value="en">{t('english')}</option>
              <option value="uz">{t('uzbek')}</option>
              <option value="ru">{t('russian')}</option>
            </select>
          </div>

          <div className="setting-item">
            <label>{t('theme')}</label>
            <select
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
            >
              <option value="light">{t('light')}</option>
              <option value="dark">{t('dark')}</option>
              <option value="auto">{t('auto')}</option>
            </select>
          </div>

          <div className="setting-item">
            <label>{t('defaultExpenseCategory')}</label>
            <select
              value={settings.defaultCategory}
              onChange={(e) => handleSettingChange('defaultCategory', e.target.value)}
            >
              <option value="">{t('selectCategory')}</option>
              <option value="Food">{t('food')}</option>
              <option value="Transport">{t('transport')}</option>
              <option value="Entertainment">{t('entertainment')}</option>
              <option value="Shopping">{t('shopping')}</option>
              <option value="Bills">{t('bills')}</option>
              <option value="Healthcare">{t('healthcare')}</option>
              <option value="Education">{t('education')}</option>
              <option value="Other">{t('other')}</option>
            </select>
          </div>
        </div>

        {/* Display Settings */}
        <div className="settings-section">
          <h3 className="section-title">Display</h3>

          <div className="setting-item checkbox-item">
            <label>
              <input
                type="checkbox"
                checked={settings.showDecimals}
                onChange={(e) => handleSettingChange('showDecimals', e.target.checked)}
              />
              <span className="checkbox-label">Show decimal places</span>
            </label>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-section">
          <h3 className="section-title">Notifications</h3>

          <div className="setting-item checkbox-item">
            <label>
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => handleSettingChange('notifications', e.target.checked)}
              />
              <span className="checkbox-label">Enable notifications</span>
            </label>
          </div>

          <div className="setting-item checkbox-item">
            <label>
              <input
                type="checkbox"
                checked={settings.budgetAlerts}
                onChange={(e) => handleSettingChange('budgetAlerts', e.target.checked)}
              />
              <span className="checkbox-label">Budget alerts</span>
            </label>
          </div>
        </div>

        {/* Data Settings */}
        <div className="settings-section">
          <h3 className="section-title">Data</h3>

          <div className="setting-item checkbox-item">
            <label>
              <input
                type="checkbox"
                checked={settings.autoBackup}
                onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
              />
              <span className="checkbox-label">Auto backup data</span>
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="settings-actions">
          <button
            type="button"
            onClick={handleReset}
            className="btn-reset"
          >
            Reset to Default
          </button>
          <div className="action-buttons">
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
        </div>
      </div>
    </Modal>
  );
};

export default SettingsModal;