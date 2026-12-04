import { useEffect, useState } from "react";
import "../styles/ExpenseItemPage.css";
import { useTheme } from "../context/ThemeContext";
import { FaPlus } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import SimpleBackdrop from "../components/SimpleBackdrop";

const API_URL = "https://dummyjson.com/products";
const ITEMS_PER_PAGE = 6;

const initialFormData = {
    amount: "",
    type: "",
    title: "",
    description: "",
    image: "",
};

const validateForm = ({ amount, type, title }) => {
    const errors = {};
    const numericAmount = Number(amount);

    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
        errors.amount = "Enter an amount greater than zero.";
    }

    if (!type) {
        errors.type = "Select a type.";
    }

    if (!title.trim()) {
        errors.title = "Enter a title.";
    }

    return errors;
};

function ExpenseItemPage() {
    const { theme } = useTheme();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [isAddFormOpen, setIsAddFormOpen] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    const [formErrors, setFormErrors] = useState({});

    const openAddForm = () => {
        setIsAddFormOpen(true);
    };

    const closeAddForm = () => {
        setIsAddFormOpen(false);
        setFormData(initialFormData);
        setFormErrors({});
    };

    const fetchProducts = async () => {
        setLoading(true);

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Could not load expense items");
            }

            const data = await response.json();
            setProducts(data.products);
        } catch (fetchError) {
            console.log(fetchError.message);
        } finally {
            setTimeout(() => {
                setLoading(false);
            },1000);
        }
    };

    const handleFormChange = (event) => {
        const { name, value } = event.target;
        setFormData((currentData) => ({ ...currentData, [name]: value }));
        setFormErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    };

    const handleImagechange = (event) => {
        const file = event.target.files[0];
        if (!file) {
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData((currentData) => ({
                ...currentData,
                image: reader.result, 
            }));
        };
        reader.readAsDataURL(file);
    };

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        const validationerrors = validateForm(formData);
        setFormErrors(validationerrors);

        if (Object.keys(validationerrors).length > 0) {
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: formData.title.trim(),
                    price: Number(formData.amount),
                    category: formData.type,
                    description: formData.description.trim(),
                }),
            });

            if (!response.ok) {
                throw new Error("could not save expense item. please try again.");
            }

            const newProduct = await response.json();
            setProducts((prevProducts) => [
                { ...newProduct, image: newProduct.image || formData.image },
                 ...prevProducts
            ]);
            setCurrentPage(1);
            setFormData(initialFormData);
            setFormErrors({});
            setIsAddFormOpen(false);
        } catch (requestError) {
            console.log(requestError);
        }
        finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchProducts();
    }, []);

    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const visibleProducts = products.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <>
            <SimpleBackdrop open={loading} />
            <div className={`expense-items-page ${theme}`}>
                <main className="expense-item">
                    <header className="iteams-header">
                        <div className="items-heading">
                            <h1>Expense Items</h1>
                            <span>Browse items and their prices from the API.</span>
                        </div>
                        <button
                            className="add-item-button"
                            aria-label="Add expense item"
                            onClick={openAddForm}
                        >
                            <FaPlus aria-hidden="true" />
                            <span>Add Item</span>
                        </button>
                    </header>

                    {isAddFormOpen && (
                        <div className="items-form-overlay">
                            <section
                                className="item-form-dialog"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="item-form-title"
                            >
                                <div className="item-form-heading">
                                    <div>
                                        <span className="item-form-eyebrow">NEW ENTRY</span>
                                        <h2 id="item-form-title">Add Expense Item</h2>
                                        <p>Enter the details for the item you want to track.</p>
                                    </div>
                                    <button
                                        className="close-item-form"
                                        aria-label="Close form"
                                        onClick={closeAddForm}
                                    >
                                        <FaXmark aria-hidden="true" />
                                    </button>
                                </div>


                                <form
                                    className="item-form" onSubmit={handleFormSubmit}>
                                    <label htmlFor="item-amount">Amount</label>
                                    <div className="amount-input">
                                        <span aria-hidden="true">$</span>
                                        <input
                                            id="item-amount"
                                            name="amount"
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            placeholder="0.00"
                                            value={formData.amount}
                                            onChange={handleFormChange}
                                            aria-invalid={Boolean(formErrors.amount)}
                                            aria-describedby={formErrors.amount ? "item-amount-error" : undefined}
                                        />
                                    </div>
                                    {formErrors.amount && (
                                        <span className="item-form-error" id="item-amount-error">
                                            {formErrors.amount}
                                        </span>
                                    )}

                                    <label htmlFor="item-type">Type</label>
                                    <select
                                        id="item-type"
                                        name="type"
                                        value={formData.type}
                                        onChange={handleFormChange}
                                        aria-invalid={Boolean(formErrors.type)}
                                        aria-describedby={formErrors.type ? "item-type-error" : undefined}
                                    >
                                        <option value="" disabled>
                                            Select a type
                                        </option>
                                        <option value="food">Food</option>
                                        <option value="shopping">Shopping</option>
                                        <option value="transportation">Transportation</option>
                                        <option value="utilities">Utilities</option>
                                        <option value="other">Other</option>
                                    </select>
                                    {formErrors.type && (
                                        <span className="item-form-error" id="item-type-error">
                                            {formErrors.type}
                                        </span>
                                    )}

                                    <label htmlFor="item-title">Title</label>
                                    <input
                                        id="item-title"
                                        name="title"
                                        type="text"
                                        placeholder="e.g. Weekly groceries"
                                        value={formData.title}
                                        onChange={handleFormChange}
                                        aria-invalid={Boolean(formErrors.title)}
                                        aria-describedby={formErrors.title ? "item-title-error" : undefined}
                                    />
                                    {formErrors.title && (
                                        <span className="item-form-error" id="item-title-error">
                                            {formErrors.title}
                                        </span>
                                    )}

                                    <label htmlFor="item-description">Description</label>
                                    <textarea
                                        id="item-description"
                                        name="description"
                                        rows="4"
                                        placeholder="Add a few details about this expense..."
                                        value={formData.description}
                                        onChange={handleFormChange}
                                    />
                                    <label htmlFor="item-image">Image</label>
                                    <input 
                                        id="item-image"
                                        name="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImagechange}
                                    />
                                    {formData.image && (
                                        <img 
                                            className="image-preview"
                                            src={formData.image}
                                            alt="Selected expense item"
                                        />
                                    )}

                                    <div className="item-form-actions">
                                        <button
                                            type="button"
                                            className="cancel-item-button"
                                        >
                                            Cancel
                                        </button>
                                        <button className="save-item-button">
                                            Save item
                                        </button>
                                    </div>
                                </form>
                            </section>
                        </div>
                    )}

                    {loading && <p className="items-message">Loading items...</p>}

                    {!loading && (
                        <section className="iteams-grid">
                            {visibleProducts.map((product) => (
                                <article className="item-card" key={product.id}>
                                    product.image && (
                                        <img 
                                            className="item-card-image"
                                            src={product.image}
                                            alt={product.title}
                                        />
                                    )
                                    <div className="item-card-top">
                                        <span>{product.category}</span>
                                        <strong>${product.price}</strong>
                                    </div>
                                    <h2>{product.title}</h2>
                                    <p>{product.description}</p>
                                </article>
                            ))}
                        </section>
                    )}

                    {!loading && totalPages > 1 && (
                        <div className="pagination">
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => page - 1)}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>
                            <span>
                                Page {currentPage} of {totalPages}
                            </span>
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => page + 1)}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}

export default ExpenseItemPage;
