import React from 'react';
import { categoryColors, categoryEmojis, months } from '../utils/constants';

const ExpenseList = ({
  expenses,
  onEdit,
  onDelete,
  searchTerm,
  selectedMonth,
  selectedYear
}) => {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        {selectedMonth === 'all' && selectedYear === 'all'
          ? (searchTerm ? '🔍 No matching expenses found.' : '📝 No expenses added yet.')
          : `📅 No expenses in ${selectedMonth === 'all' ? 'any month' : months.find(m => m.value === selectedMonth)?.label || ''} ${selectedYear === 'all' ? 'any year' : selectedYear}.`}
      </div>
    );
  }

  return (
    <div className="expenses-list">
      {expenses.map(exp => (
        <div key={exp.id} className="expense-item">
          <div className="expense-main">
            <span
              className="expense-indicator"
              style={{ background: categoryColors[exp.category] }}
            />
            <div className="expense-details">
              <div className="expense-header">
                <strong className="expense-amount">
                  ₹{Number(exp.amount).toLocaleString('en-IN')}
                </strong>
                <span className="expense-category" style={{ color: categoryColors[exp.category] }}>
                  {categoryEmojis[exp.category]} {exp.category}
                </span>
              </div>
              <small className="expense-meta">
                {exp.note} • {exp.date.split('-').reverse().join('-')}
              </small>
            </div>
          </div>

          <div className="expense-actions">
            <button
              onClick={() => onEdit(exp)}
              className="btn-edit"
              title="Edit"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(exp.id)}
              className="btn-delete"
              title="Delete"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
