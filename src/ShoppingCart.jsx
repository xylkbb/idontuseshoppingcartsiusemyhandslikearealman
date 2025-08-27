import React, { useReducer } from 'react';
import './ShoppingCart.css';

// Available products
const products = [
    { id: 1, name: 'Laptop', price: 999.99 },
    { id: 2, name: 'Phone', price: 699.99 },
    { id: 3, name: 'Headphones', price: 199.99 },
    { id: 4, name: 'Keyboard', price: 79.99 },
    { id: 5, name: 'Mouse', price: 49.99 }
];

// Reducer function to manage cart state
function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingItem = state.find(item => item.id === action.payload.id);
            if (existingItem) {
                return state.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...state, { ...action.payload, quantity: 1 }];
            }
        }

        case 'REMOVE_ITEM': {
            return state.filter(item => item.id !== action.payload);
        }

        case 'UPDATE_QUANTITY': {
            const { id, quantity } = action.payload;
            if (quantity <= 0) {
                return state.filter(item => item.id !== id);
            } else {
                return state.map(item =>
                    item.id === id
                        ? { ...item, quantity: quantity }
                        : item
                );
            }
        }

        case 'CLEAR_CART': {
            return [];
        }

        default:
            return state;
    }
}

function ShoppingCart() {
    const [cart, dispatch] = useReducer(cartReducer, []);

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getItemQuantity = (productId) => {
        const cartItem = cart.find(item => item.id === productId);
        return cartItem ? cartItem.quantity : 0;
    };

    const addToCart = (product) => {
        dispatch({ type: 'ADD_ITEM', payload: product });
    };

    const removeFromCart = (productId) => {
        dispatch({ type: 'REMOVE_ITEM', payload: productId });
    };

    const updateQuantity = (productId, newQuantity) => {
        dispatch({
            type: 'UPDATE_QUANTITY',
            payload: { id: productId, quantity: newQuantity }
        });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    return (
        <div className="shopping-cart">
            <h1>Shopping Cart</h1>


            <div className="products">
                <h2>Available Products</h2>
                {products.map(product => (
                    <div key={product.id} className="product-item">
                        <div className="product-info">
                            <span className="product-name">{product.name}</span>
                            <span className="product-price">${product.price.toFixed(2)}</span>
                        </div>
                        <div className="product-actions">
                            <span className="in-cart">In Cart: {getItemQuantity(product.id)}</span>
                            <button
                                className="add-button"
                                onClick={() => addToCart(product)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>


            <div className="cart">
                <h2>Your Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})</h2>

                {cart.length === 0 ? (
                    <p className="empty-cart">Your cart is empty</p>
                ) : (
                    <>
                        {cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="item-info">
                                    <span className="item-name">{item.name}</span>
                                    <span className="item-price">${item.price.toFixed(2)} each</span>
                                </div>

                                <div className="quantity-controls">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                    >
                                        -
                                    </button>
                                    <span className="quantity">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="item-total">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>

                                <button
                                    className="remove-button"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        <div className="cart-actions">
                            <button
                                className="clear-button"
                                onClick={clearCart}
                            >
                                Clear Cart
                            </button>
                        </div>
                    </>
                )}

                <div className="total">
                    <strong>Total: ${calculateTotal().toFixed(2)}</strong>
                </div>
            </div>
        </div>
    );
}

export default ShoppingCart;