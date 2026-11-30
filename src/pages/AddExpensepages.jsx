import ExpenseForm from "../components/ExpenseForm";
import { useTheme } from "../context/ThemeContext";
import "../styles/AddExpensePages.css";

export default function AddExpensepages (){
    const{ theme } = useTheme();

    return(
    <div className={`addExpense-page ${theme}`}>
    
        
        <ExpenseForm/>
       
    </div>
    
    );
}
