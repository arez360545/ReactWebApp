import React from 'react';
import { categoryColors, categoryEmojis } from '../utils/constants';

const SummaryCards = ({ periodSummary, isFiltered }) => {
  return (
    <section className="summary-section">
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon">💵</div>
          <div className="card-content">
            <h3>Total Spent</h3>
            <p className="card-value">₹{periodSummary.periodTotal}</p>
            {isFiltered && <span className="card-badge">Filtered</span>}
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <h3>Top Category</h3>
            <p className="card-value" style={{ color: categoryColors[periodSummary.periodTopCategory] }}>
              {categoryEmojis[periodSummary.periodTopCategory]} {periodSummary.periodTopCategory}
            </p>
            {isFiltered && <span className="card-badge">Filtered</span>}
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon">📝</div>
          <div className="card-content">
            <h3>Total Expenses</h3>
            <p className="card-value">{periodSummary.periodCount}</p>
            {isFiltered && <span className="card-badge">Filtered</span>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SummaryCards;
