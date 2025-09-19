import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { formatCurrency, getCurrencySymbol } from '../utils/currency';
import { useTranslation } from '../utils/translations';
import './Statistics.css';

const Statistics = ({ transactions }) => {
  const { t } = useTranslation();

  // Tailwind yumshoq rang paletasi
  const COLORS = {
    indigo: '#6366f1',
    green: '#22c55e', /* green-500 */
    red: '#ef4444', /* red-500 */
    yellow: '#f59e0b',
    blue: '#3b82f6', /* blue-500 */
    purple: '#8b5cf6',
    pink: '#ec4899',
    orange: '#f97316'
  };

  const colorArray = Object.values(COLORS);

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

  // Pie Chart uchun kategoriya bo'yicha xarajatlar
  const getCategoryData = () => {
    if (!transactions || transactions.length === 0) {
      return [];
    }

    // Always use local data for accuracy
    const expenses = transactions.filter(t => t.type === 'expense');
    const categoryTotals = {};

    expenses.forEach(expense => {
      const amount = Number(expense.amount) || 0;
      if (categoryTotals[expense.category]) {
        categoryTotals[expense.category] += amount;
      } else {
        categoryTotals[expense.category] = amount;
      }
    });

    return Object.entries(categoryTotals)
      .filter(([category, amount]) => amount > 0)
      .map(([category, amount], index) => ({
        name: translateCategory(category),
        value: amount,
        color: colorArray[index % colorArray.length]
      }));
  };

  // Bar Chart uchun oylik ma'lumotlar
  const getMonthlyData = () => {
    if (!transactions || transactions.length === 0) {
      return [];
    }

    // Always use local data for accuracy
    const monthlyData = {};

    transactions.forEach(transaction => {
      const amount = Number(transaction.amount) || 0;
      const date = new Date(transaction.date);
      const monthYear = date.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric'
      });

      if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = {
          month: monthYear,
          income: 0,
          expense: 0
        };
      }

      if (transaction.type === 'income') {
        monthlyData[monthYear].income += amount;
      } else if (transaction.type === 'expense') {
        monthlyData[monthYear].expense += amount;
      }
    });

    return Object.values(monthlyData).sort((a, b) =>
      new Date(a.month + ' 01') - new Date(b.month + ' 01')
    );
  };

  const formatAmount = (value) => {
    return formatCurrency(value, false);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="tooltip-value" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{data.name}</p>
          <p className="tooltip-value" style={{ color: data.payload.color }}>
            {formatCurrency(data.value)}
          </p>
        </div>
      );
    }
    return null;
  };

  const categoryData = getCategoryData();
  const monthlyData = getMonthlyData();

  if (!transactions || transactions.length === 0) {
    return (
      <div className="statistics-empty">
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>{t('noDataToDisplay')}</h3>
          <p>{t('addTransactionsToSeeStats')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="statistics">
      <h2 className="statistics-title">{t('statistics')}</h2>

      <div className="charts-container">
        {/* Pie Chart - Kategoriya taqsimoti */}
        {categoryData.length > 0 && (
          <div className="chart-card">
            <h3 className="chart-title">{t('expensesByCategory')}</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Bar Chart - Oylik trend */}
        {monthlyData.length > 0 && (
          <div className="chart-card">
            <h3 className="chart-title">{t('monthlyTrend')}</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    stroke="#94a3b8"
                  />
                  <YAxis
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    stroke="#94a3b8"
                    tickFormatter={formatAmount}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar
                    dataKey="income"
                    fill={COLORS.green}
                    name={t('income')}
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    dataKey="expense"
                    fill={COLORS.red}
                    name={t('expense')}
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Statistics;