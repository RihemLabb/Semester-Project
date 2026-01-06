import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Plus, Minus, Trash2 } from 'lucide-react';

function CartItem({ item, index }) {
    const { updateQuantity, removeFromCart } = useContext(CartContext);
    
    const totalPrice = item.price * (item.quantity || 1);

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px',
            background: 'white',
            borderRadius: '10px',
            marginBottom: '15px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.05)'
        }}>
            <div style={{ flex: 2 }}>
                <h4 style={{ margin: '0 0 5px 0', color: '#1a1a1a' }}>{item.name}</h4>
                <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>{item.description}</p>
            </div>
            
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flex: 1,
                justifyContent: 'center'
            }}>
                <button
                    onClick={() => updateQuantity(index, (item.quantity || 1) - 1)}
                    style={{
                        background: '#f0f0f0',
                        border: 'none',
                        borderRadius: '5px',
                        padding: '5px 10px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <Minus size={16} />
                </button>
                
                <span style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    minWidth: '40px',
                    textAlign: 'center'
                }}>
                    {item.quantity || 1}
                </span>
                
                <button
                    onClick={() => updateQuantity(index, (item.quantity || 1) + 1)}
                    style={{
                        background: '#f0f0f0',
                        border: 'none',
                        borderRadius: '5px',
                        padding: '5px 10px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <Plus size={16} />
                </button>
            </div>
            
            <div style={{
                flex: 1,
                textAlign: 'right',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '15px'
            }}>
                <span style={{
                    fontSize: '1.2rem',
                    fontWeight: '700',
                    color: '#ff6b6b'
                }}>
                    {totalPrice.toFixed(2)} €
                </span>
                
                <button
                    onClick={() => removeFromCart(index)}
                    style={{
                        background: 'linear-gradient(135deg, #ff6b6b, #ff8585)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        padding: '8px 12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                    }}
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </div>
    );
}

export default CartItem;