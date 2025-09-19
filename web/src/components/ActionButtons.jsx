import React from 'react';
import { useTranslation } from '../utils/translations';
import './ActionButtons.css';

const ActionButtons = ({ onAddIncome, onAddExpense }) => {
  const { t } = useTranslation();

  return (
    <div className="action-buttons">
      <button
        className="btn btn-income"
        onClick={onAddIncome}
      >
        <span className="btn-icon">+</span>
        {t('addIncome')}
      </button>

      <button
        className="btn btn-expense"
        onClick={onAddExpense}
      >
        <span className="btn-icon">+</span>
        {t('addExpense')}
      </button>
    </div>
  );
};

export default ActionButtons;