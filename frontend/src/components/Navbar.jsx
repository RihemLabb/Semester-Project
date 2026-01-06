import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ShoppingCart, Package } from 'lucide-react';

function Navbar() {
    const { cart } = useContext(CartContext);
    
    const cartItemsCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);

    return (
        <nav style={{
            background: 'white',
            boxShadow: '0 2px 20px rgba(0, 0, 0, 0.1)',
            padding: '15px 0',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a1a1a',
                    textDecoration: 'none'
                }}>
                    <Package style={{ color: '#ff6b6b' }} />
                    <span>BrickMaster LEGO</span>
                </Link>
                
                <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <Link to="/" style={{
                        color: '#666',
                        textDecoration: 'none',
                        fontWeight: '500',
                        transition: 'color 0.3s ease'
                    }}>
                        Accueil
                    </Link>
                    <Link to="#sets" style={{
                        color: '#666',
                        textDecoration: 'none',
                        fontWeight: '500',
                        transition: 'color 0.3s ease'
                    }}>
                        Collections
                    </Link>
                    <Link to="#about" style={{
                        color: '#666',
                        textDecoration: 'none',
                        fontWeight: '500',
                        transition: 'color 0.3s ease'
                    }}>
                        À propos
                    </Link>
                    
                    <Link to="/cart" style={{
                        position: 'relative',
                        background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                        color: 'white',
                        padding: '10px 20px',
                        borderRadius: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                        fontWeight: '500'
                    }}>
                        <ShoppingCart size={20} />
                        Panier
                        {cartItemsCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'white',
                                color: '#ff6b6b',
                                borderRadius: '50%',
                                width: '20px',
                                height: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                fontWeight: 'bold',
                                border: '2px solid #ff6b6b'
                            }}>
                                {cartItemsCount}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;