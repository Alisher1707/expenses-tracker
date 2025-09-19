import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ActionButtons from './components/ActionButtons';
import Modal from './components/Modal';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Statistics from './components/Statistics';
import BalanceDisplay from './components/BalanceDisplay';
import AuthModal from './components/AuthModal';
import apiService from './services/api';
import { useTranslation } from './utils/translations';
import './App.css';

function App() {
  const { t } = useTranslation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(false);

  // Load app settings and theme on app load
  useEffect(() => {
    const loadAppSettings = () => {
      const savedSettings = localStorage.getItem('appSettings');
      if (savedSettings) {
        try {
          const settings = JSON.parse(savedSettings);
          // Apply theme
          if (settings.theme !== 'auto') {
            document.documentElement.setAttribute('data-theme', settings.theme);
          } else {
            // Auto theme - detect system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
          }
        } catch (error) {
          console.error('Error loading app settings:', error);
        }
      }
    };

    loadAppSettings();
  }, []);

  // Check for existing session on app load
  useEffect(() => {
    const checkSession = async () => {
      const userSession = localStorage.getItem('userSession');
      if (userSession) {
        try {
          const userData = JSON.parse(userSession);

          // Verify token with backend
          const profileResponse = await apiService.getProfile();
          if (profileResponse.success) {
            setUser(userData);
            setIsAuthenticated(true);
            // Load transactions after successful auth
            loadTransactions();
          } else {
            // Token invalid, clear storage and show auth
            localStorage.removeItem('userSession');
            localStorage.removeItem('userProfile');
            setShowAuthModal(false);
          }
        } catch (error) {
          console.error('Session check failed:', error);
          // Clear invalid session
          localStorage.removeItem('userSession');
          localStorage.removeItem('userProfile');
          setShowAuthModal(false);
        }
      } else {
        setShowAuthModal(false);
      }
    };

    checkSession();
  }, []);

  // Load transactions from backend
  const loadTransactions = async () => {

    setIsLoadingTransactions(true);
    try {
      const response = await apiService.getTransactions();
      if (response.success) {
        // Convert date strings to Date objects for compatibility
        const transactionsWithDates = response.data.transactions.map(transaction => ({
          ...transaction,
          id: transaction._id,
          timestamp: new Date(transaction.date)
        }));
        setTransactions(transactionsWithDates);
      }
    } catch (error) {
      console.error('Failed to load transactions:', error);
    } finally {
      setIsLoadingTransactions(false);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    setShowAuthModal(false);
    // Load transactions after login
    loadTransactions();
  };

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    localStorage.removeItem('userProfile');
    setUser(null);
    setIsAuthenticated(false);
    setShowAuthModal(true);
  };

  const handleAddIncome = () => {
    setModalType('income');
    setIsModalOpen(true);
  };

  const handleAddExpense = () => {
    setModalType('expense');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalType(null);
  };

  const handleSubmitTransaction = async (transactionData) => {
    try {
      const response = await apiService.createTransaction(transactionData);
      if (response.success) {
        const newTransaction = {
          ...response.data.transaction,
          id: response.data.transaction._id,
          timestamp: new Date(response.data.transaction.date)
        };

        setTransactions(prev => [...prev, newTransaction]);
        handleCloseModal();
      }
    } catch (error) {
      console.error('Failed to create transaction:', error);
      // Show error to user
    }
  };

  const handleGetStarted = () => {
    // Check if user is already logged in
    const userSession = localStorage.getItem('userSession');
    if (userSession) {
      // User is logged in, go to dashboard
      setIsAuthenticated(true);
      const userData = JSON.parse(userSession);
      setUser(userData);
      loadTransactions();
    } else {
      // User not logged in, show auth modal
      setShowAuthModal(true);
    }
  };

  // Show login modal if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="App">
        <div className="login-page">
          <div className="login-header">
            <div className="logo-section">
              <span className="logo-icon">💰</span>
              <h1>{t('appName')}</h1>
            </div>
            <p className="login-subtitle">
              {t('appSubtitle')}
            </p>
          </div>

          <div className="login-features">
            <div className="feature">
              <div className="feature-icon">📊</div>
              <h3>{t('trackExpenses')}</h3>
              <p>{t('trackExpensesDesc')}</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💹</div>
              <h3>{t('visualReports')}</h3>
              <p>{t('visualReportsDesc')}</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🎯</div>
              <h3>{t('goalSetting')}</h3>
              <p>{t('goalSettingDesc')}</p>
            </div>
          </div>

          <button
            className="get-started-btn"
            onClick={handleGetStarted}
          >
            {t('getStarted')}
          </button>
        </div>

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar onLogout={handleLogout} />
      <main className="main-content">
        <h1>{t('welcomeBack_user')}, {user?.firstName}! 👋</h1>
        <p>{t('trackDescription')}</p>

        <ActionButtons
          onAddIncome={handleAddIncome}
          onAddExpense={handleAddExpense}
        />

        <BalanceDisplay transactions={transactions} />

        <div className="content-layout">
          <div className="left-column">
            {isLoadingTransactions ? (
              <div className="loading-message">Loading transactions...</div>
            ) : (
              <TransactionList transactions={transactions} />
            )}
          </div>
          <div className="right-column">
            <Statistics transactions={transactions} />
          </div>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={modalType === 'income' ? t('addIncome') : t('addExpense')}
        >
          {modalType && (
            <TransactionForm
              type={modalType}
              onSubmit={handleSubmitTransaction}
              onCancel={handleCloseModal}
            />
          )}
        </Modal>
      </main>
    </div>
  );
}

export default App;