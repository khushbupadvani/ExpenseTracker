import { FaMoon, FaSun } from 'react-icons/fa';
import '../styles/Navbar.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';


export default function Navbar(){
    const { theme, toggleTheme } = useTheme();

    const navigate = useNavigate();
    const logout = (event) => {
        event.preventDefault();
        localStorage.removeItem('user');
        navigate('/Login');
    };

    return(
        <div className={`main-container ${theme}`}>
            <div className='nav-container'>
                <div>
                    <h1>ExpenseTracker</h1>
                </div>
                <div className='nav-link'>
                    <ul>
                        <li><NavLink to="/" className={({ isActive }) => `links ${isActive ? 'nav-active' : ''}`}>Home</NavLink></li>
                    </ul >

                    <ul>
                        <li><NavLink to="/add-expense" className={({ isActive }) => `links ${isActive ? 'nav-active' : ''}`}>Add Expense</NavLink></li>
                    </ul>
                         
                    <ul>
                        <li><NavLink to="/expense-items" className={({ isActive }) => `links ${isActive ? 'nav-active' : ''}`}>Expense Items</NavLink></li>
                    </ul>
                </div>

            <div className='nav-actions'>

                <button
                    type="button"
                    className='theme-toggle'
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                    onClick={toggleTheme}>
                    {theme === 'light' ? <FaMoon /> : <FaSun />}
                </button>

                <a href="/Login" className="links logout-btn" onClick={logout}>
                    Logout
                </a>
                </div>
            </div>
        </div>
        )
}
















































































































