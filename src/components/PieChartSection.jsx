import React from 'react';
import { Pie } from 'react-chartjs-2';
import { getPieChartOptions } from '../utils/chartConfig';

const PieChartSection = ({ pieChartData, theme, themeColors }) => {
  return (
    <div className="chart-container">
      <h3>💰 Spending by Category</h3>
      {pieChartData ? (
        <div className="chart-wrapper">
          <Pie
            key={`pie-${theme}`}
            data={pieChartData}
            options={getPieChartOptions(theme, themeColors)}
          />
        </div>
      ) : (
        <div className="empty-chart">
          <p>📊 No expense data to display</p>
          <small>Add some expenses to see the breakdown</small>
        </div>
      )}
    </div>
  );
};

export default PieChartSection;