import React from 'react';
import { formatCurrency } from '../utils/currency';
import { useTranslation } from '../utils/translations';
import './BalanceDisplay.css';

const BalanceDisplay = ({ transactions }) => {
  const { t } = useTranslation();

  const calculateTotals = () => {
    if (!transactions || transactions.length === 0) {
      return {
        totalIncome: 0,
        totalExpense: 0,
        balance: 0
      };
    }

    const totals = transactions.reduce(
      (acc, transaction) => {
        // Ensure amount is a number
        const amount = Number(transaction.amount) || 0;

        if (transaction.type === 'income') {
          acc.totalIncome += amount;
        } else if (transaction.type === 'expense') {
          acc.totalExpense += amount;
        }
        return acc;
      },
      { totalIncome: 0, totalExpense: 0 }
    );

    const balance = totals.totalIncome - totals.totalExpense;

    return {
      ...totals,
      balance
    };
  };

  const formatAmount = (amount) => {
    return formatCurrency(Math.abs(amount), false);
  };

  // Always use local calculation for accuracy
  const totals = calculateTotals();
  const { totalIncome, totalExpense, balance } = totals;

  // Remove loading state since we're calculating locally

  return (
    <div className="balance-display">
      <div className="balance-cards">
        {/* Total Balance */}
        <div className="balance-card balance-main">
          <div className="balance-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 1v6m0 6v6" />
              <path d="m9 9 3-3 3 3" />
              <path d="M21 5v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
            </svg>
          </div>
          <div className="balance-info">
            <h3 className="balance-label">{t('totalBalance')}</h3>
            <p className={`balance-amount ${balance >= 0 ? 'positive' : 'negative'}`}>
              {balance >= 0 ? '+' : '-'} {formatCurrency(balance)}
            </p>
          </div>
        </div>

        {/* Total Income */}
        <div className="balance-card income-card">
          <div className="balance-icon income-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7" />
              <path d="M17 7H7" />
              <path d="M17 7V17" />
            </svg>
          </div>
          <div className="balance-info">
            <h4 className="balance-label">{t('totalIncome')}</h4>
            <p className="balance-amount income-amount">
              + {formatCurrency(totalIncome)}
            </p>
          </div>
        </div>

        {/* Total Expense */}
        <div className="balance-card expense-card">
          <div className="balance-icon expense-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 17L7 7" />
              <path d="M7 7H17" />
              <path d="M7 7V17" />
            </svg>
          </div>
          <div className="balance-info">
            <h4 className="balance-label">{t('totalExpense')}</h4>
            <p className="balance-amount expense-amount">
              - {formatCurrency(totalExpense)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BalanceDisplay;