import React, { useState } from 'react';
import { getCurrencySymbol } from '../utils/currency';
import './TransactionForm.css';

const TransactionForm = ({ type, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const incomeCategories = ['Salary', 'Freelance', 'Business', 'Investment', 'Gift', 'Other'];
  const expenseCategories = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Education', 'Other'];

  const categories = type === 'income' ? incomeCategories : expenseCategories;

  const formatNumber = (value) => {
    // Remove all non-numeric characters except decimal point
    const numericValue = value.replace(/[^\d.]/g, '');

    // Split by decimal point
    const parts = numericValue.split('.');

    // Format the integer part with commas
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    // Rejoin with decimal point if there was one
    return parts.join('.');
  };

  const parseFormattedNumber = (formattedValue) => {
    // Remove commas and return the numeric value
    return formattedValue.replace(/,/g, '');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'amount') {
      // Format the amount input with commas
      const formattedValue = formatNumber(value);
      setFormData(prev => ({
        ...prev,
        [name]: formattedValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && formData.category) {
      // Parse the formatted amount back to a number
      const numericAmount = parseFormattedNumber(formData.amount);
      onSubmit({
        ...formData,
        amount: parseFloat(numericAmount),
        type
      });
      setFormData({
        amount: '',
        category: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      <div className="form-group">
        <label htmlFor="amount">💰 Amount ({getCurrencySymbol()})</label>
        <input
          type="text"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Enter amount..."
          required
          inputMode="numeric"
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">📝 Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Choose a category...</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">📄 Description (optional)</label>
        <input
          type="text"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter description..."
          maxLength="500"
        />
      </div>

      <div className="form-group">
        <label htmlFor="date">📅 Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          Save
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;