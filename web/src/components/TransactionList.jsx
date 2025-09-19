import React from 'react';
import { formatCurrency } from '../utils/currency';
import { useTranslation } from '../utils/translations';
import './TransactionList.css';

const TransactionList = ({ transactions }) => {
  const { t } = useTranslation();

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('uz-UZ').format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('uz-UZ', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getIcon = (type) => {
    return type === 'income' ? '💵' : '💸';
  };

  const getAmountClass = (type) => {
    return type === 'income' ? 'amount-income' : 'amount-expense';
  };

  const getAmountPrefix = (type) => {
    return type === 'income' ? '+' : '-';
  };

  const translateCategory = (category) => {
    const categoryMap = {
      'Salary': t('salary'),
      'Freelance': t('freelance'),
      'Business': t('business'),
      'Investment': t('investment'),
      'Gift': t('gift'),
      'Food': t('food'),
      'Transport': t('transport'),
      'Entertainment': t('entertainment'),
      'Shopping': t('shopping'),
      'Bills': t('bills'),
      'Healthcare': t('healthcare'),
      'Education': t('education'),
      'Other': t('other')
    };
    return categoryMap[category] || category;
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="transaction-list-empty">
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>{t('noTransactionsYet')}</h3>
          <p>{t('startAddingTransactions')}</p>
        </div>
      </div>
    );
  }

  // Tranzaksiyalarni sana bo'yicha tartiblash (yangilari birinchi)
  const sortedTransactions = [...transactions].sort((a, b) =>
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="transaction-list">
      <h2 className="list-title">{t('recentTransactions')}</h2>
      <div className="transactions">
        {sortedTransactions.map((transaction) => (
          <div key={transaction.id} className="transaction-card">
            <div className="transaction-icon">
              <span className={`icon ${transaction.type}`}>
                {getIcon(transaction.type)}
              </span>
            </div>

            <div className="transaction-details">
              <div className="transaction-category">
                {translateCategory(transaction.category)}
              </div>
              <div className="transaction-date">
                {formatDate(transaction.date)}
              </div>
            </div>

            <div className={`transaction-amount ${getAmountClass(transaction.type)}`}>
              {getAmountPrefix(transaction.type)} {formatCurrency(transaction.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;