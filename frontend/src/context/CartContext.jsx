import { createContext, useState } from "react";
export const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    
    const addToCart = (product) => {
        setCart(currentCart => {
            const existingItemIndex = currentCart.findIndex(item => item.id === product.id);
            
            if (existingItemIndex >= 0) {
                // If product already in cart, increase quantity
                const updatedCart = [...currentCart];
                updatedCart[existingItemIndex] = {
                    ...updatedCart[existingItemIndex],
                    quantity: (updatedCart[existingItemIndex].quantity || 1) + 1
                };
                return updatedCart;
            } else {
                // If product not in cart, add with quantity 1
                return [...currentCart, { ...product, quantity: 1 }];
            }
        });
    };
    
    const removeFromCart = (index) => {
        const updated = cart.filter((_, i) => i !== index);
        setCart(updated);
    };
    
    const clearCart = () => {
        setCart([]);
    };
    
    const updateQuantity = (index, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(index);
            return;
        }
        
        const updated = [...cart];
        updated[index].quantity = newQuantity;
        setCart(updated);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                clearCart,
                updateQuantity
            }}
        >
            {children}
        </CartContext.Provider>
    );
}