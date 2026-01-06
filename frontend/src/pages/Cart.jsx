import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { ShoppingBag, CreditCard } from 'lucide-react';

function Cart() {
    const { cart, clearCart } = useContext(CartContext);
    
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

    const validateOrder = () => {
        alert("Commande validée avec succès ✔");
        clearCart();
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
            <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '30px',
                color: '#1a1a1a',
                textAlign: 'center'
            }}>
                <ShoppingBag style={{ marginRight: '10px', display: 'inline-block' }} />
                Mon Panier
            </h1>
            
            {cart.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '60px 20px',
                    background: 'white',
                    borderRadius: '15px',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)'
                }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        background: 'linear-gradient(135deg, #f0f0f0, #e0e0e0)',
                        borderRadius: '50%',
                        margin: '0 auto 30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <ShoppingBag size={40} color="#999" />
                    </div>
                    <h3 style={{ color: '#666', marginBottom: '15px' }}>
                        Votre panier est vide
                    </h3>
                    <p style={{ color: '#999', marginBottom: '30px' }}>
                        Ajoutez des produits LEGO à votre panier pour continuer vos achats
                    </p>
                    <a href="/" style={{
                        display: 'inline-block',
                        padding: '12px 30px',
                        background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                        color: 'white',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        fontWeight: '600'
                    }}>
                        Découvrir les produits
                    </a>
                </div>
            ) : (
                <>
                    <div style={{ marginBottom: '40px' }}>
                        {cart.map((item, index) => (
                            <CartItem key={index} item={item} index={index} />
                        ))}
                    </div>
                    
                    <div style={{
                        background: 'white',
                        borderRadius: '15px',
                        padding: '30px',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                        position: 'sticky',
                        bottom: '20px'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '30px'
                        }}>
                            <div>
                                <h3 style={{ margin: '0 0 5px 0', color: '#1a1a1a' }}>
                                    Total du panier
                                </h3>
                                <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>
                                    {cart.length} produit{cart.length > 1 ? 's' : ''} dans le panier
                                </p>
                            </div>
                            
                            <div style={{ textAlign: 'right' }}>
                                <div style={{
                                    fontSize: '2.5rem',
                                    fontWeight: '700',
                                    color: '#ff6b6b',
                                    lineHeight: '1'
                                }}>
                                    {total.toFixed(2)} €
                                </div>
                                <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '0.9rem' }}>
                                    TVA incluse
                                </p>
                            </div>
                        </div>
                        
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '20px'
                        }}>
                            <button 
                                onClick={clearCart}
                                style={{
                                    padding: '15px',
                                    background: '#f0f0f0',
                                    color: '#666',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                Vider le panier
                            </button>
                            
                            <button 
                                onClick={validateOrder}
                                style={{
                                    padding: '15px',
                                    background: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <CreditCard size={20} />
                                Payer la commande
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;