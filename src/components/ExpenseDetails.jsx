import { useEffect, useState } from 'react'
import "../styles/ExpenseDetails.css";
import { useParams } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function ExpenseDetails() {
    const { id } = useParams();
    const { theme } = useTheme();
    const [expenses, setExpenses] = useState(null);

    useEffect(() => {
        const savedExpenses = JSON.parse(localStorage.getItem('expenses') || '[]');
        const expense = savedExpenses.find((item) => String(item.id) === id);

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setExpenses(expense || null);
    }, [id]);

  return (
    <div className={`expense-details ${theme}`}>
        <h1>Expense Details</h1>

        <div className="details-card">
            <p><strong>Amount:</strong> <span>₹{expenses?.amount}</span></p>
            <p><strong>Description:</strong> <span>{expenses?.description}</span></p>
            <p><strong>Date:</strong> <span>{expenses?.date}</span></p>
            <p><strong>Category:</strong> <span>{expenses?.category}</span></p>
        </div>
    </div>
  )
}

export default ExpenseDetails
