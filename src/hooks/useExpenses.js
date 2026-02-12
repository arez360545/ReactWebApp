import { useState, useEffect } from 'react';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = () => {
    fetch('http://localhost:5000/expenses')
      .then(res => res.json())
      .then(data => setExpenses(data))
      .catch(err => console.error('Failed to fetch expenses:', err));
  };

  const addExpense = (expense) => {
    return fetch('http://localhost:5000/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expense)
    })
      .then(res => res.json())
      .then(data => {
        setMessage(data.message || 'Expense added!');
        fetchExpenses();
        return data;
      })
      .catch(err => {
        setMessage('Failed to add expense');
        console.error(err);
        throw err;
      });
  };

  const updateExpense = (id, expense) => {
    return fetch(`http://localhost:5000/expenses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expense)
    })
      .then(res => res.json())
      .then(data => {
        setMessage(data.message || 'Expense updated!');
        fetchExpenses();
        return data;
      })
      .catch(err => {
        setMessage('Failed to update expense');
        console.error(err);
        throw err;
      });
  };

  const deleteExpense = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      return fetch(`http://localhost:5000/expenses/${id}`, {
        method: 'DELETE',
      })
        .then(res => res.json())
        .then(data => {
          setMessage(data.message || 'Expense deleted!');
          fetchExpenses();
          return data;
        })
        .catch(err => {
          setMessage('Failed to delete expense');
          console.error(err);
          throw err;
        });
    }
    return Promise.resolve();
  };

  return {
    expenses,
    message,
    setMessage,
    addExpense,
    updateExpense,
    deleteExpense,
    fetchExpenses
  };
};
