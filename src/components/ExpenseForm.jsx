import "../styles/ExpenseForm.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { useTheme } from "../context/ThemeContext";
import { toast } from "react-toastify";

export default function ExpenseForm() {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [formData, setFormData] = useState({
        amount: "",
        description: '',
        date: new Date().toISOString().split('T')[0],
        category: '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: name === "amount" ? Number(value) : value,
        }));
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.amount || formData.amount <= 0) {
            newErrors.amount = 'Enter an amount greater than 0';
        }
        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        }
        if (!formData.date) {
            newErrors.date = 'Date is required';
        }
        if (!formData.category) {
            newErrors.category = 'Select a category';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
        const newExpense = { ...formData, id: uuidv4() };

        localStorage.setItem('expenses', JSON.stringify([...expenses, newExpense]));
        toast.success("Expense added successfully!");
        navigate("/");
    }

    return (
        <div className={`expenseform ${theme}`}>
            <form onSubmit={handleSubmit}>
                <h1>Expense Form</h1>

                <input
                    type="number"
                    name="amount"
                    placeholder="Enter amount.."
                    value={formData.amount}
                    onChange={handleChange}
                />
                {errors.amount && <p className="validation">{errors.amount}</p>}

                <input
                    type="text"
                    name="description"
                    placeholder="Enter Description.."
                    value={formData.description}
                    onChange={handleChange}
                />
                {errors.description && <p className="validation">{errors.description}</p>}

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                />
                {errors.date && <p className="validation">{errors.date}</p>}

                <label htmlFor="category">Category:</label>
                <select id="category" name="category" value={formData.category} onChange={handleChange}>
                    <option value="">Select Category</option>
                    <option value="food">Food</option>
                    <option value="shopping">Shopping</option>
                    <option value="Transportation">Transportation</option>
                    <option value="education">Education</option>
                    <option value="phoneBill">Phone Bill</option>
                    <option value="entertainment">Entertainment</option>
                </select>

                {errors.category && <p className="validation">{errors.category}</p>}

                <div className="btn">
                    <button type="submit">Add Expense</button>
                </div>
            </form>
        </div>
    );
}
