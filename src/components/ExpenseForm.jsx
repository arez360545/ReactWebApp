import React from 'react';
import { categoryColors, categoryEmojis } from '../utils/constants';

const ExpenseForm = ({
  amount,
  setAmount,
  category,
  setCategory,
  note,
  setNote,
  date,
  setDate,
  editingId,
  message,
  onSubmit,
  onCancel
}) => {
  return (
    <section className="form-section">
      <h2>{editingId ? '✏️ Edit Expense' : '➕ Add New Expense'}</h2>
      
      <form onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 450"
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {Object.keys(categoryColors).map(cat => (
                <option key={cat} value={cat}>
                  {categoryEmojis[cat]} {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Note</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Swiggy order"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingId ? 'Update' : 'Add'} Expense
          </button>

          {editingId && (
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {message && (
        <div className={`message ${message.includes('Failed') || message.includes('Invalid') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </section>
  );
};

export default ExpenseForm;
