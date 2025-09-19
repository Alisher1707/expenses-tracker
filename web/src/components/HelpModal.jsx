import React, { useState } from 'react';
import Modal from './Modal';
import './HelpModal.css';

const HelpModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('faq');

  const faqData = [
    {
      question: "How do I add a new income or expense?",
      answer: "Click on the 'Add Income' or 'Add Expense' buttons on the main dashboard. Fill in the amount, select a category, and choose the date. Then click 'Save' to add the transaction."
    },
    {
      question: "Can I edit or delete transactions?",
      answer: "Currently, you can view all your transactions in the list. Future updates will include editing and deleting capabilities."
    },
    {
      question: "How are the charts calculated?",
      answer: "The pie chart shows your expenses by category, while the bar chart displays monthly income vs expenses trends. All calculations are based on your transaction data."
    },
    {
      question: "Where is my data stored?",
      answer: "Your data is stored locally in your browser's storage. This means your information stays private and doesn't leave your device."
    },
    {
      question: "Can I export my data?",
      answer: "Data export functionality is planned for future releases. You'll be able to export your transactions in CSV and PDF formats."
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Help & Support"
    >
      <div className="help-content">
        {/* Tab Navigation */}
        <div className="help-tabs">
          <button
            className={`tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveTab('faq')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <path d="M12 17h.01"/>
            </svg>
            FAQ
          </button>
          <button
            className={`tab-btn ${activeTab === 'guide' ? 'active' : ''}`}
            onClick={() => setActiveTab('guide')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10,9 9,9 8,9"/>
            </svg>
            Guide
          </button>
          <button
            className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Contact
          </button>
        </div>

        {/* Tab Content */}
        <div className="help-tab-content">
          {activeTab === 'faq' && (
            <div className="faq-section">
              <h3>Frequently Asked Questions</h3>
              <div className="faq-list">
                {faqData.map((faq, index) => (
                  <div key={index} className="faq-item">
                    <button
                      className={`faq-question ${openFaq === index ? 'open' : ''}`}
                      onClick={() => toggleFaq(index)}
                    >
                      <span>{faq.question}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="faq-icon"
                      >
                        <polyline points="6,9 12,15 18,9"/>
                      </svg>
                    </button>
                    {openFaq === index && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'guide' && (
            <div className="guide-section">
              <h3>Getting Started Guide</h3>
              <div className="guide-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Add Your First Transaction</h4>
                    <p>Click on "Add Income" or "Add Expense" to record your first financial transaction. Choose the appropriate category and amount.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Monitor Your Balance</h4>
                    <p>View your total balance, income, and expenses in the dashboard cards. These update automatically as you add transactions.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Analyze Your Spending</h4>
                    <p>Use the charts to understand your spending patterns by category and track your monthly financial trends.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h4>Customize Settings</h4>
                    <p>Access the profile menu to adjust your preferences, including currency, language, and notification settings.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="contact-section">
              <h3>Contact Support</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Email Support</h4>
                    <p>support@myexpenses.com</p>
                    <small>We typically respond within 24 hours</small>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Phone Support</h4>
                    <p>+998 (90) 123-45-67</p>
                    <small>Mon-Fri, 9:00 AM - 6:00 PM</small>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Live Chat</h4>
                    <p>Available on our website</p>
                    <small>Real-time support during business hours</small>
                  </div>
                </div>
              </div>

              <div className="app-info">
                <h4>App Information</h4>
                <div className="info-grid">
                  <div>
                    <strong>Version:</strong> 1.0.0
                  </div>
                  <div>
                    <strong>Last Updated:</strong> September 2024
                  </div>
                  <div>
                    <strong>Developer:</strong> My Expenses Team
                  </div>
                  <div>
                    <strong>License:</strong> MIT
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default HelpModal;