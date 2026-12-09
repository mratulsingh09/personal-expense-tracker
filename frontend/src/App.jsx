import { useState, useEffect } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || '/api/expenses';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [editId, setEditId] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [currentStep, setCurrentStep] = useState(0);

  const steps = ['Expense title', 'Category', 'Amount', 'Date', 'Payment method'];
  const stepValues = [title, category, amount, date, paymentMode];
  const canContinue = String(stepValues[currentStep]).trim() !== '';

  const fetchExpenses = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setExpenses(data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const expenseData = {
      title,
      category,
      amount: parseFloat(amount),
      date,
      payment_mode: paymentMode,
    };

    if (editId) {
      await fetch(`${API_URL}/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseData),
      });
      setEditId(null);
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseData),
      });
    }

    setTitle('');
    setCategory('Food');
    setAmount('');
    setDate('');
    setPaymentMode('UPI');
    setCurrentStep(0);
    fetchExpenses();
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setAmount(item.amount);
    setDate(item.date);
    setPaymentMode(item.payment_mode);
    setCurrentStep(0);
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchExpenses();
  };

  const filteredExpenses =
    filterCategory === 'All'
      ? expenses
      : expenses.filter((item) => item.category === filterCategory);

  const totalAll = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalFiltered = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="container">
      <h1>Personal Expense Manager</h1>

      <form className="expense-wizard" onSubmit={handleSubmit}>
        <div className="wizard-progress" aria-live="polite">
          <p>STEP {currentStep + 1} OF {steps.length}</p>
          <progress value={currentStep + 1} max={steps.length} aria-label="Form progress" />
        </div>

        <div className="wizard-field">
          <h2>{steps[currentStep]}</h2>

          {currentStep === 0 && (
            <input
              autoFocus
              type="text"
              placeholder="e.g. Lunch"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          )}

          {currentStep === 1 && (
            <select autoFocus value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Bills">Bills</option>
              <option value="Shopping">Shopping</option>
              <option value="Other">Other</option>
            </select>
          )}

          {currentStep === 2 && (
            <input
              autoFocus
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          )}

          {currentStep === 3 && (
            <input
              autoFocus
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          )}

          {currentStep === 4 && (
            <select autoFocus value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
              <option value="UPI">UPI</option>
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="Net Banking">Net Banking</option>
            </select>
          )}
        </div>

        <div className="wizard-actions">
          <button
            className="back-button"
            type="button"
            onClick={() => setCurrentStep((step) => step - 1)}
            disabled={currentStep === 0}
          >
            Back
          </button>
          {currentStep < steps.length - 1 ? (
            <button
              className="next-button"
              type="button"
              onClick={() => setCurrentStep((step) => step + 1)}
              disabled={!canContinue}
            >
              Next
            </button>
          ) : (
            <button className="next-button" type="submit">
              {editId ? 'Update Expense' : 'Add Expense'}
            </button>
          )}
        </div>
      </form>

      <div className="summary">
        <div>
          <label>Filter Category: </label>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="All">All</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <strong>Total Expenses: ₹{totalAll.toFixed(2)}</strong>
        </div>

        <div>
          <strong>Selected ({filterCategory}) Total: ₹{totalFiltered.toFixed(2)}</strong>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Payment Mode</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredExpenses.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.category}</td>
              <td>₹{item.amount}</td>
              <td>{item.date}</td>
              <td>{item.payment_mode}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(item)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;